const style = require('./style');
const path = require('node:path').posix;
const fs = require('node:fs');
const { randomBytes } = require('node:crypto');

// 将同名实现和接口折叠为一个节点。只解析项目内可定位的 include。
function model(files) {
    const owners = new Map();
    const names = [...files.keys()].sort();
    for (const name of names) {
        const stem = name.replace(/\.h(pp)?$/, '');
        const pair = [stem + '.c', stem + '.cpp'].find(p => files.has(p));
        owners.set(name, pair || name);
    }
    const nodes = [...new Set(owners.values())].map(id => ({
        id, files: names.filter(n => owners.get(n) === id), label: path.basename(id)
    }));
    const edges = new Map();
    for (const [file, text] of files) {
        const source = owners.get(file);
        const clean = text.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
        for (const [, ref] of clean.matchAll(/^[ \t]*#[ \t]*include[ \t]*["<]([^">\r\n]+)[">]/gm)) {
            const local = path.join(path.dirname(file), ref);
            const target = owners.get(local) || owners.get(path.normalize(ref)) ||
                owners.get(path.join('src', ref)) || owners.get(path.join('include', ref));
            if (!target || target === source) continue;
            const key = JSON.stringify([source, target]);
            if (!edges.has(key)) edges.set(key, {source, target, refs: []});
            edges.get(key).refs.push(file + ' → ' + ref);
        }
    }
    return {nodes, edges: [...edges.values()]};
}

function connect(vscode, context, view, folders, onChange, headings) {
    const web = view.webview;
    web.options = {enableScripts: true, localResourceRoots: []};
    const nonce = randomBytes(20).toString('hex');
    const read = file => fs.readFileSync(context.asAbsolutePath(file), 'utf8');
    let links = new Map();
    let generation = 0;
    async function refresh() {
        const version = ++generation;
        const active = vscode.window.activeTextEditor?.document.uri;
        const folder = active && vscode.workspace.getWorkspaceFolder(active);
        const root = folders.find(f => f.toString() === folder?.uri.toString()) || folders[0];
        const found = root ? await vscode.workspace.findFiles(
            new vscode.RelativePattern(root, '**/*.{c,h,cpp,hpp}'),
            '**/{node_modules,.git,.pio,build,dist,out,vendor}/**', 301) : [];
        const limited = found.length > 300;
        if (limited) found.length = 300;
        const files = new Map();
        const sections = {};
        const next = new Map();
        let current;
        for (const uri of found) {
            // VS Code 处理 Windows 盘符和路径大小写差异，再统一使用正斜杠。
            const name = vscode.workspace.asRelativePath(uri, false).replace(/\\/g, '/');
            const doc = vscode.workspace.textDocuments.find(d => d.uri.toString() === uri.toString());
            let text;
            try {
                text = doc ? doc.getText() : Buffer.from(await vscode.workspace.fs.readFile(uri)).toString('utf8');
            } catch { continue; }
            if (uri.toString() === active?.toString()) current = name;
            next.set(name, uri);
            const profile = style.read(vscode, uri);
            const flatten = entries => entries.flatMap(({label, line, level, number, children}) =>
                [{label: number ? number + ' ' + label : label, line, level}, ...flatten(children)]);
            sections[name] = flatten(headings(text.split(/\r?\n/), uri, profile));
            files.set(name, text);
        }
        if (version !== generation) return;
        links = next;
        await web.postMessage({...model(files), sections, current, limited, profile:style.read(vscode, root)});
    }
    const subscriptions = [
        onChange(refresh),
        web.onDidReceiveMessage(async msg => {
            if (msg.type === 'ready') return refresh();
            if (msg.type === 'settings') return vscode.commands.executeCommand('headingFolds.edit');
            const uri = links.get(msg.file);
            if (msg.type !== 'open' || !uri) return;
            const editor = await vscode.window.showTextDocument(uri, {preview:false});
            const line = Number.isInteger(msg.line) ? msg.line : 0;
            if (line < 0 || line >= editor.document.lineCount) return;
            const pos = new vscode.Position(line, 0);
            editor.selection = new vscode.Selection(pos, pos);
            editor.revealRange(editor.selection, vscode.TextEditorRevealType.InCenterIfOutsideViewport);
        })
    ];
    view.onDidDispose(() => {
        generation++;
        subscriptions.forEach(sub => sub.dispose());
    });
    web.html = read('graph.html').replaceAll('__NONCE__', nonce)
        .replace('__SCRIPT__', () => read('layout.js') + '\n' + read('view.js'));
}

module.exports = {model, connect};
