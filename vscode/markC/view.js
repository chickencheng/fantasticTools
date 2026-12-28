const vscode = acquireVsCodeApi();
const el = id => document.getElementById(id);
const saved = vscode.getState() || {};
let zoom = saved.zoom || 1;
let selected = saved.selected || 'main.c';
let data;
const openFile = (file, line = 0) => vscode.postMessage({type:'open', file, line});

function svgPart(parent, tag, attrs, label) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (label !== undefined) node.textContent = label;
    parent.append(node);
    return node;
}

// 正交折线的拐角用二次曲线过渡。
function route(points) {
    const near = (a,b) => {
        const len = Math.hypot(b[0]-a[0], b[1]-a[1]);
        const ratio = len ? Math.min(0.5, 7/len) : 0;
        return a.map((x,i) => x + (b[i]-x)*ratio);
    };
    let d = 'M'+points[0];
    for (let i=1; i<points.length-1; i++) {
        const p = points[i];
        d += ' L'+near(p,points[i-1])+' Q'+p+' '+near(p,points[i+1]);
    }
    return d+' L'+points.at(-1);
}

function draw() {
    const {nodes, edges, height} = layout(data);
    el('notice').textContent = data.limited ? '仅显示前 300 个文件' :
        nodes.size ? '箭头指向依赖项 · 同名头文件与源文件合并' : '请打开包含 C/C++ 文件的本地文件夹';
    el('canvas').replaceChildren();

    const svg = svgPart(el('canvas'),'svg',{viewBox:'0 0 410 '+height,width:zoom*100+'%',role:'group','aria-label':'项目依赖关系'});
    const defs = svgPart(svg,'defs',{});
    const marker = svgPart(defs,'marker',{id:'arrow',viewBox:'0 0 10 10',refX:9,refY:5,
        markerWidth:6,markerHeight:6,orient:'auto'});
    svgPart(marker,'path',{d:'M1 1L9 5L1 9',fill:'none',stroke:'#c2cedb','stroke-width':1.6});
    const active = data.nodes.find(n=>n.files.includes(selected));
    const lines = [];
    for (const edge of edges) {
        const a = nodes.get(edge.source), b = nodes.get(edge.target);
        const left = Math.sign(b.x-a.x);
        const top = a.y+22, bottom = b.y-26;
        const start = a.x+left*24, end = b.x-left*24;
        let points = [[start,top],[start,top+16],[end,top+16],[end,bottom]];
        if (!left) points = [[start,top],[end,bottom]];
        if (bottom-top > 80) {
            const via = a.x === 205 ? (b.x < a.x ? 135 : 275) : (a.x < 205 ? 135 : 275);
            points = [[start,top],[start,top+15],[via,top+15],[via,bottom-12],[end,bottom-12],[end,bottom]];
        }
        if (bottom <= top) {
            const side = a.x < 205 ? 1 : -1;
            const via = a.x+side*66;
            points = [[a.x+side*54,a.y],[via,a.y],[via,b.y-34],[b.x,b.y-34],[b.x,bottom]];
        }
        const line = svgPart(svg,'path',{d:route(points),class:'line','marker-end':'url(#arrow)'});
        svgPart(line,'title',{},edge.refs.join('\n'));
        lines.push({line,edge});
    }
    function highlight(id) {
        for (const {line,edge} of lines) {
            const related = edge.source===id || edge.target===id;
            line.classList.toggle('hot',related);
            line.classList.toggle('muted',!!id && !related);
        }
    }
    for (const item of nodes.values()) {
        const root = item.root;
        const g = svgPart(svg,'g',{class:item.fill?'group':root?'root':'file',
            transform:'translate('+item.x+' '+item.y+')',role:'button',tabindex:0,'aria-label':item.label});
        const target = item.id;
        svgPart(g,'title',{},item.files?.join('\n') || item.label);
        svgPart(g,'rect',{x:-54,y:-22,width:108,height:44,rx:12,
            fill:item.fill || (root?'#29395d':'#002b50'),
            stroke:active?.id===item.id?'#78daff':'#516073','stroke-width':active?.id===item.id?2:1});
        const text = svgPart(g,'text',{x:0,y:5,'text-anchor':'middle'},item.label);
        if (item.label.length>12) {
            text.setAttribute('textLength',96);
            text.setAttribute('lengthAdjust','spacingAndGlyphs');
        }
        g.onclick = () => openFile(target);
        g.onkeydown = event => { if (event.key === 'Enter') openFile(target); };
        g.onmouseenter = () => highlight(item.id);
        g.onmouseleave = () => highlight(null);
    }
    vscode.setState({zoom,selected});
}

function render() {
    const files = Object.keys(data.sections).sort();
    if (!files.includes(selected)) selected = files[0];
    draw();
    el('file').replaceChildren(...files.map(f=>new Option(f,f,false,f===selected)));
    const pair = data.nodes.find(n=>n.files.includes(selected))?.files.find(f=>f!==selected);
    el('pair').hidden = !pair;
    el('pair').textContent = /\.h(pp)?$/.test(pair) ? '接口' : '实现';
    el('pair').onclick = () => openFile(pair);
    el('sections').replaceChildren();
    for (const section of data.sections[selected] || []) {
        const btn = document.createElement('button');
        btn.className = 'l'+section.level;
        const row = data.profile.levels[section.level-1];
        if (data.profile.sidebar) {
            btn.style.color = row.color;
            btn.style.fontFamily = row.font;
            btn.style.fontSize = row.size+'px';
            btn.style.fontStyle = row.italic?'italic':'normal';
            btn.style.fontWeight = row.bold?'bold':'normal';
            btn.style.textDecoration = row.underline?'underline':'none';
        }
        btn.textContent = section.label;
        const number = document.createElement('span');
        number.textContent = section.line+1;
        if (data.profile.showLines) btn.append(number);
        btn.onclick = () => openFile(selected, section.line);
        el('sections').append(btn);
    }
}
el('settings').onclick = () => vscode.postMessage({type:'settings'});
el('file').onchange = event => openFile(event.target.value);
el('less').onclick = () => { zoom = Math.max(.75,zoom-.25); draw(); };
el('more').onclick = () => { zoom = Math.min(3,zoom+.25); draw(); };
el('fit').onclick = () => { zoom = 1; draw(); };
window.addEventListener('message', event => {
    data = event.data;
    selected = data.current || selected;
    render();
});
vscode.postMessage({type:'ready'});
