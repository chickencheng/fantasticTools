const style = require('./style');
// 同级或更高级标题结束当前分区。函数内部的分区不能越过所在代码块。
function ranges(lines) {
    const stack = [];
    const result = [];
    function close(end) {
        const { start } = stack.pop();
        while (end > start && !lines[end].trim()) end--;
        if (end > start) result.push({ start, end });
    }
    lines.forEach((line, index) => {
        if (!line.trim()) return;
        const indent = line.match(/^\s*/)[0].replace(/\t/g, '    ').length;
        const match = /^\s*\/\/\s+(#{1,4})\s+\S/.exec(line);
        const level = match ? match[1].length : Infinity;
        while (stack.length) {
            const top = stack[stack.length - 1];
            if (top.level < level && top.indent <= indent) break;
            close(index - 1);
        }
        if (match) stack.push({ start: index, level, indent });
    });
    while (stack.length) close(lines.length - 1);
    return result.sort((a, b) => a.start - b.start);
}

// 每个文件独立建立目录，标题对应的行号与编辑器使用相同的零基索引。
function headings(lines, uri, profile = style.base()) {
    let serial = 0;
    const roots = [];
    const parents = [];
    lines.forEach((line, index) => {
        const match = /^\s*\/\/\s+(#{1,4})\s+(\S.*)$/.exec(line);
        if (!match) return;
        const node = { label: match[2].trim(), level: match[1].length,
            uri, line: index, children: [] };
        while (parents.length && parents.at(-1).level >= node.level) parents.pop();
        // 以实际父节点为准，跳过某级时不生成 1.0.1 之类的空层。
        const parent = parents.at(-1);
        const siblings = parent ? parent.children : roots;
        siblings.push(node);
        parents.push(node);
    });
    // 收齐同级标题后再编号。独立标题不占序号，子节点沿用最近的有效父编号。
    function assign(nodes, inherited) {
        const totals = new Map();
        const counts = new Map();
        for (const {level} of nodes) totals.set(level, (totals.get(level) || 0) + 1);
        for (const node of nodes) {
            const level = node.level;
            let parts = inherited;
            node.number = '';
            if (totals.get(level) > 1 && profile.levels[level-1].format !== 'none') {
                const index = counts.get(level) || 0;
                const result = style.ordinal(profile, level, index, serial++, inherited);
                node.number = result.number;
                parts = result.parts;
                counts.set(level, index + 1);
            }
            assign(node.children, parts);
        }
    }
    assign(roots, []);
    return roots;
}

// 前缀独立装饰，选区经过的行保留原文。移动光标时复用已解析的位置。
function hiddenMarkers(markers, selections) {
    return markers.filter(range => !selections.some(selection =>
        selection.start.line <= range.start.line && range.start.line <= selection.end.line));
}

function bindHeadingStyles(vscode, context, folders) {
    const prefixes = new WeakMap();
    const hidden = vscode.window.createTextEditorDecorationType({
        textDecoration: 'none; font-size: 0px; letter-spacing: 0px',
        opacity: '0'
    });
    function updatePrefixes(editor) {
        const markers = prefixes.get(editor);
        if (!markers) return;
        const enabled = vscode.workspace.getConfiguration('headingFolds', editor.document.uri)
            .get('hideMarkers', true);
        editor.setDecorations(hidden, enabled ? hiddenMarkers(markers, editor.selections) : []);
    }
    // 一个工作区一组样式，样式改变时释放旧装饰，避免覆盖其他工作区。
    const cache = new Map();
    function stylesFor(folder, profile) {
        const key = folder.fsPath;
        const signature = JSON.stringify(profile.levels);
        const old = cache.get(key);
        if (old?.signature === signature) return old.styles;
        old?.styles.forEach(s => s.dispose());
        const styles = profile.levels.map(row => {
            const font = row.font ? 'font-family: "' + row.font + '", sans-serif; ' : '';
            const css = (row.underline ? 'underline' : 'none') + '; ' + font + 'font-size: ' + row.size + 'px';
            return vscode.window.createTextEditorDecorationType({
                color: row.color, fontWeight: row.bold ? 'bold' : 'normal',
                fontStyle: row.italic ? 'italic' : 'normal', letterSpacing: 'normal',
                textDecoration: css,
                // 虚拟序号由独立的 before 元素渲染，需显式复用标题字体。
                before: {
                    color: row.color,
                    fontWeight: row.bold ? 'bold' : 'normal',
                    fontStyle: row.italic ? 'italic' : 'normal',
                    textDecoration: css
                }
            });
        });
        cache.set(key, {signature, styles});
        return styles;
    }
    // 恢复标签页时 Windows 盘符的大小写可能发生变化，按本地路径匹配。
    function paint(editor) {
        if (!editor || editor.document.isClosed || editor.document.uri.scheme !== 'file') return;
        const filename = editor.document.uri.fsPath;
        const folder = vscode.workspace.getWorkspaceFolder(editor.document.uri);
        if (!folder || !/\.(?:c|h|cpp|hpp)$/i.test(filename)) return;
        const profile = style.read(vscode, editor.document.uri);
        const styles = stylesFor(folder.uri, profile);
        const groups = styles.map(() => []);
        const markers = [];
        function collect(nodes) {
            for (const node of nodes) {
                const line = editor.document.lineAt(node.line);
                const start = line.text.indexOf(node.label, line.text.indexOf('#') + node.level);
                if (start > line.firstNonWhitespaceCharacterIndex) {
                    markers.push(new vscode.Range(node.line, line.firstNonWhitespaceCharacterIndex,
                        node.line, start));
                }
                if (start >= 0) {
                    const range = new vscode.Range(node.line, start, node.line, start + node.label.length);
                    // 虚拟前缀不改变源码、折叠范围和跳转行号。
                    groups[node.level - 1].push(node.number
                        ? {range, renderOptions: {before: {color: profile.levels[node.level - 1].color, contentText: node.number + '\u00a0'}}}
                        : range);
                }
                collect(node.children);
            }
        }
        collect(headings(editor.document.getText().split(/\r?\n/), editor.document.uri, profile));
        styles.forEach((style, i) => editor.setDecorations(style, groups[i]));
        prefixes.set(editor, markers);
        updatePrefixes(editor);
    }
    const repaint = () => vscode.window.visibleTextEditors.forEach(paint);
    let timer;
    function restore() {
        repaint();
        clearTimeout(timer);
        timer = setTimeout(repaint, 350);
    }
    context.subscriptions.push(hidden, {dispose: () => {
        clearTimeout(timer);
        cache.forEach(entry => entry.styles.forEach(s => s.dispose()));
    }},
        vscode.window.onDidChangeTextEditorSelection(e => updatePrefixes(e.textEditor)),
        vscode.window.onDidChangeVisibleTextEditors(restore),
        vscode.window.onDidChangeActiveTextEditor(restore),
        vscode.window.onDidChangeActiveColorTheme(restore),
        vscode.window.onDidChangeWindowState(state => { if (state.focused) restore(); }),
        vscode.workspace.onDidOpenTextDocument(restore),
        vscode.workspace.onDidChangeConfiguration(event => {
            if (event.affectsConfiguration('editor') || event.affectsConfiguration('headingFolds')) restore();
        }),
        vscode.workspace.onDidChangeTextDocument(event => {
            for (const editor of vscode.window.visibleTextEditors) {
                if (editor.document === event.document) paint(editor);
            }
        }));
    restore();
}

function activate(context) {
    const vscode = require('vscode');
    const selector = [];
    for (const folder of vscode.workspace.workspaceFolders || []) {
        if (folder.uri.scheme !== 'file') continue;
        selector.push({
            scheme: 'file',
            pattern: new vscode.RelativePattern(folder, '**/*.{c,h,cpp,hpp}')
        });
    }
    const folders = selector.map(s => s.pattern.baseUri);
    bindHeadingStyles(vscode, context, folders);
    require('./studio').register(vscode, context);
    const graph = require('./graph');
    const changed = new vscode.EventEmitter();
    let timer;
    const refresh = () => {
        clearTimeout(timer);
        timer = setTimeout(() => changed.fire(undefined), 180);
    };
    context.subscriptions.push(changed, { dispose: () => clearTimeout(timer) },
        vscode.window.registerWebviewViewProvider('fantastic.dependencies', {
            resolveWebviewView(view) {
                graph.connect(vscode, context, view, folders, changed.event, headings);
            }
        }),
        vscode.workspace.onDidChangeTextDocument(e => {
            if (vscode.languages.match(selector, e.document)) refresh();
        }),
        vscode.workspace.onDidChangeConfiguration(event => {
            if (event.affectsConfiguration('headingFolds')) refresh();
        }),
        vscode.window.onDidChangeActiveTextEditor(refresh)
    );
    for (const { pattern } of selector) {
        const watcher = vscode.workspace.createFileSystemWatcher(pattern);
        context.subscriptions.push(watcher, watcher.onDidChange(refresh),
            watcher.onDidCreate(refresh), watcher.onDidDelete(refresh));
    }
    context.subscriptions.push(vscode.languages.registerFoldingRangeProvider(selector, {
        provideFoldingRanges(document) {
            const blocks = ranges(document.getText().split(/\r?\n/));
            return blocks.map(({ start, end }) =>
                new vscode.FoldingRange(start, end, vscode.FoldingRangeKind.Region));
        }
    }));
}

module.exports = { activate, ranges, headings, bindHeadingStyles, hiddenMarkers };
