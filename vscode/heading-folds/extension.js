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
function headings(lines, uri) {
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
        const ordinal = siblings.length + 1;
        node.number = parent ? parent.number + '.' + ordinal : String(ordinal);
        siblings.push(node);
        parents.push(node);
    });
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
    const styles = ['#FFD166', '#63C8FF', '#65E6BD', '#D9A6FF'].map((color, i) =>
        vscode.window.createTextEditorDecorationType({
            color,
            fontWeight: i === 0 ? 'bold' : 'normal',
            letterSpacing: 'normal',
            textDecoration: `none; font-family: "Microsoft YaHei", sans-serif; font-size: ${18 - i}px`
        }));
    // 恢复标签页时 Windows 盘符的大小写可能发生变化，按本地路径匹配。
    const path = require('node:path');
    function paint(editor) {
        if (!editor || editor.document.isClosed || editor.document.uri.scheme !== 'file') return;
        const filename = editor.document.uri.fsPath;
        if (!folders.some(folder => /^(?!\.\.[\\/]).+\.(?:c|h|cpp|hpp)$/i.test(
            path.relative(folder.fsPath, filename)))) return;
        const groups = styles.map(() => []);
        const numbered = vscode.workspace.getConfiguration('headingFolds', editor.document.uri)
            .get('numberHeadings', true);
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
                    groups[node.level - 1].push(numbered
                        ? {range, renderOptions: {before: {contentText: node.number + '\u00a0'}}}
                        : range);
                }
                collect(node.children);
            }
        }
        collect(headings(editor.document.getText().split(/\r?\n/), editor.document.uri));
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
    context.subscriptions.push(...styles, hidden, {dispose: () => clearTimeout(timer)},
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
            if (event.affectsConfiguration('headingFolds.numberHeadings')) refresh();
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
