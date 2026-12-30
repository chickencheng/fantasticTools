"use strict";

const { Plugin, ItemView, TFile, Notice, setIcon, parseLinktext } = require("obsidian");

const VIEW = "starry-graph";
const TITLE = "starry-graph";
const TAU = Math.PI * 2;
const DEG = TAU / 360;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const compare = new Intl.Collator("zh-CN", { numeric: true }).compare;
const byName = (a, b) => compare(a.name, b.name) || compare(a.id, b.id);
const list = value => (Array.isArray(value) ? value : [value]).filter(x => typeof x === "string" && x.trim());
const types = ["总览", "领域", "分类", "笔记"];
const darkColors = ["#37c9ff", "#8693ff", "#c193ff", "#31d9c4", "#ff9c60", "#ff6386", "#ffcb51", "#65afff", "#4bde93"];
const lightColors = ["#007da7", "#4a55c7", "#8c47c6", "#008578", "#be5715", "#ca2d59", "#996907", "#226dc3", "#168254"];
const defaults = {
    level: 3, shape: 0, relations: true, labels: true,
    centerStrength: .82, repelStrength: 12.89, linkStrength: 1, linkDistance: 30,
    compact: 60, twist: 14, rotate: 0, fontSize: 14
};
const sliders = {
    centerStrength: ["图谱向心力", 0, 1, .01],
    repelStrength: ["节点间的排斥力", 0, 20, .01],
    linkStrength: ["相连节点间的吸引力", 0, 1, .01],
    linkDistance: ["连线长度", 30, 300, 1],
    fontSize: ["文字大小", 12, 20, 1, " px"],
    compact: ["紧凑度", 0, 100, 1, "%"],
    twist: ["旋臂弧度", 0, 42, 1, "°"],
    rotate: ["整体旋转", -180, 180, 1, "°"]
};

function readConfig(data) {
    const cfg = { ...defaults };
    for (const [key, value] of Object.entries(data || {})) {
        if (!Object.hasOwn(defaults, key) || typeof value !== typeof defaults[key]) continue;
        if (typeof value === "boolean") cfg[key] = value;
        else if (Number.isFinite(value)) {
            if (key === "level" || key === "shape") cfg[key] = clamp(Math.round(value), key === "level" ? 1 : 0, key === "level" ? 3 : 1);
            else cfg[key] = clamp(value, sliders[key][1], sliders[key][2]);
        }
    }
    return cfg;
}

// 节点 ID 是完整路径。虚拟文件夹以 / 结尾，不能与 Markdown 路径冲突。
function buildGraph(app) {
    const cache = app.metadataCache;
    const files = app.vault.getMarkdownFiles().slice().sort((a, b) => compare(a.path, b.path));
    const map = new Map(), pages = [], dirs = new Map();
    function make(id, name, file, fm = {}) {
        const n = {
            id, name, file, kind: fm["类型"], parent: null, kids: [],
            size: Number(fm["节点大小"]) || 0, incoming: new Set(), outgoing: new Set(),
            aliases: list(fm.aliases ?? fm.alias), tags: list(fm.tags),
            x: 0, y: 0, vx: 0, vy: 0
        };
        map.set(id, n);
        return n;
    }
    for (const file of files) {
        const fm = cache.getFileCache(file)?.frontmatter || {};
        const n = make(file.path, file.basename, file, fm);
        n.folder = file.path.slice(0, file.path.lastIndexOf("/") + 1);
        if (n.folder.endsWith("/" + n.name + "/") || n.folder === n.name + "/") dirs.set(n.folder, n);
        pages.push({ n, fm });
    }
    const root = pages.find(p => p.n.kind === "总览" && !p.n.folder)?.n
        || pages.find(p => p.n.kind === "总览")?.n
        || pages.find(p => !p.n.folder && /^(?:总览|.*[（(]总览[)）])$/.test(p.n.name))?.n
        || make("/", app.vault.getName(), null);

    const up = dir => dir.slice(0, dir.lastIndexOf("/", dir.length - 2) + 1);
    function folderNode(dir) {
        if (!dir) return root;
        if (dirs.has(dir)) return dirs.get(dir);
        const n = make(dir, dir.slice(up(dir).length, -1), null);
        dirs.set(dir, n);
        n.parent = folderNode(up(dir));
        return n;
    }
    function resolve(value, source) {
        const link = value.trim().replace(/^!?\[\[|\]\]$/g, "").split("|")[0];
        const path = parseLinktext(link).path.trim();
        if (!path) return null;
        const dest = cache.getFirstLinkpathDest(path, source.id);
        return dest && dest.path !== source.id ? map.get(dest.path) : null;
    }
    const suggested = new Map();
    for (const { n, fm } of pages) {
        for (const child of list(fm["下级"])) {
            const target = resolve(child, n);
            if (target && !suggested.has(target)) suggested.set(target, n);
        }
    }
    for (const { n, fm } of pages) {
        if (n === root) continue;
        for (const value of list(fm["上级"])) {
            n.parent = resolve(value, n);
            if (n.parent) break;
        }
        n.parent ||= suggested.get(n) || (n.kind === "领域" ? root :
            folderNode(dirs.get(n.folder) === n ? up(n.folder) : n.folder));
    }
    // 出现循环上级时，确定性地将环上一个节点接回总览。
    const done = new Set([root]);
    for (const n of map.values()) {
        if (done.has(n)) continue;
        const trail = new Set();
        let p = n;
        while (!done.has(p) && !trail.has(p)) {
            trail.add(p);
            p = p.parent;
        }
        if (trail.has(p)) p.parent = root;
        for (const m of trail) done.add(m);
    }
    for (const n of map.values()) if (n.parent) n.parent.kids.push(n);
    for (const n of map.values()) {
        n.kids.sort(byName);
        const index = !n.file || dirs.get(n.folder) === n;
        n.k = n === root ? 0 : n.kind === "领域" ? 1 : n.kind === "分类" ? 2 :
            n.kids.length || index ? (n.parent === root ? 1 : 2) : 3;
        n.title = n.k === 1 ? n.name.replace(/^\d+[ ._-]+(?=\S)/, "") : n.name;
        n.search = [n.name, ...n.aliases, n.id, ...n.tags.map(t => "#" + t)].join("\n").toLowerCase();
    }
    // 广度顺序使可见性、子树高度与权重的计算都不依赖递归深度。
    const nodes = [root];
    root.group = -1;
    root.kids.forEach((n, i) => {
        const number = /^0*(\d{1,3})\s/.exec(n.name);
        n.group = number && +number[1] ? +number[1] - 1 : i;
    });
    for (const n of nodes) {
        for (const child of n.kids) {
            if (n !== root) child.group = n.group;
            nodes.push(child);
        }
    }
    nodes.forEach((n, i) => { n.index = i; });
    const tree = nodes.slice(1).map(b => ({ a: b.parent, b, cross: false }));
    const links = [];
    function addLink(n, dest) {
        if (!dest?.file || n === dest || n.outgoing.has(dest)) return;
        n.outgoing.add(dest);
        dest.incoming.add(n);
        if (dest.parent === n || n.parent === dest || dest.outgoing.has(n)) return;
        links.push({ a: n, b: dest, cross: true });
    }
    for (const { n } of pages) {
        for (const path of Object.keys(cache.resolvedLinks[n.id] || {})) addLink(n, map.get(path));
        // 个别版本尚未将属性链接并入 resolvedLinks；按目标去重。
        for (const ref of cache.getFileCache(n.file)?.frontmatterLinks || []) {
            addLink(n, resolve(ref.link, n));
        }
    }
    const signature = JSON.stringify(nodes.map(n => [
        n.id, n.parent?.id, n.k, n.size, n.search, Array.from(n.outgoing, m => m.index).sort((a,b) => a-b)
    ]));
    return { nodes, map, root, tree, links, signature, count: files.length };
}

// 子树占据连续角区。小图用确定性插入搜索缩短跨分支双链、减少交叉；
// 大图保留自然排序，避免随笔记增多产生无界的组合搜索。
function orderGalaxy(graph) {
    const { root, nodes, links } = graph;
    const groups = nodes.filter(n => n.kids.length > 1);
    for (let i = nodes.length - 1; i >= 0; --i) {
        const n = nodes[i];
        n.leaves = n.kids.reduce((sum, k) => sum + k.leaves, 0) || 1;
        n.height = n.kids.reduce((h, k) => Math.max(h, k.height + 1), 0);
    }
    for (const n of nodes) n.branch = n.parent && n.parent !== root ? n.parent.branch : n;
    for (let i = nodes.length - 1; i > 0; --i) {
        const n = nodes[i];
        n.weight = n.kids.reduce((sum, k) => sum + k.weight, 0) ||
            (1 + 1.03 / n.branch.leaves + .28 / n.parent.leaves);
    }
    const total = root.kids.reduce((sum, n) => sum + n.weight, 0) || 1;
    function spans() {
        root.start = 0;
        root.pos = 0;
        for (const n of nodes) {
            let x = n.start;
            for (const child of n.kids) {
                child.start = x;
                child.pos = x + child.weight / 2;
                x += child.weight;
            }
        }
    }
    function cost() {
        spans();
        let value = 0;
        for (let i = 0; i < links.length; i++) {
            const { a, b } = links[i];
            const l = Math.min(a.pos, b.pos), r = Math.max(a.pos, b.pos);
            const d = Math.min(r - l, total - r + l) / total;
            value += d + 1.8 * d * d;
            for (let j = 0; j < i; j++) {
                const { a: u, b: v } = links[j];
                if (u === a || u === b || v === a || v === b) continue;
                if ((u.pos > l && u.pos < r) !== (v.pos > l && v.pos < r)) value += 2;
            }
        }
        return value;
    }
    const work = groups.reduce((sum, n) => sum + n.kids.length ** 2, 0) * (nodes.length + links.length ** 2);
    if (links.length && work < 800000 && nodes.length <= 180) {
        let seed = 73, best = Infinity, bestOrder;
        const starts = clamp(Math.floor(900000 / Math.max(1, work)), 1, 7);
        for (let s = 0; s < starts; s++) {
            if (s) for (const n of groups) {
                const a = n.kids;
                for (let i = a.length - 1; i > 0; i--) {
                    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
                    const j = Math.floor((i + 1) * seed / 4294967296);
                    [a[i], a[j]] = [a[j], a[i]];
                }
            }
            let current = cost();
            for (let pass = 0; pass < 5; pass++) {
                const prev = current;
                for (const { kids } of groups) {
                    for (const item of kids.slice()) {
                        let target = kids.indexOf(item);
                        kids.splice(target, 1);
                        for (let t = 0; t <= kids.length; t++) {
                            kids.splice(t, 0, item);
                            const score = cost();
                            kids.splice(t, 1);
                            if (score < current - 1e-8) { current = score; target = t; }
                        }
                        kids.splice(target, 0, item);
                    }
                }
                if (current === prev) break;
            }
            if (current < best) { best = current; bestOrder = groups.map(n => n.kids.slice()); }
        }
        groups.forEach((n, i) => { n.kids = bestOrder[i]; });
    }
    spans();
    const largest = root.kids.slice().sort((a, b) => b.weight - a.weight || byName(a, b))[0];
    const offset = -360 * (largest?.pos || 0) / total - 12;
    for (const n of nodes) {
        n.angle = 360 * n.pos / total + offset;
        n.distance = !n.parent ? 0 : n.parent === root ? (n.k === 3 ? .86 : .36) :
            n.parent.distance + (1 - n.parent.distance) / (1 + n.height);
    }
}

function neighborhood(center) {
    const others = [...new Set([...center.incoming, ...center.outgoing])].sort((a, b) => a.group - b.group || byName(a,b));
    const members = new Set([center, ...others]);
    const edges = [];
    for (const a of members) for (const b of a.outgoing) {
        if (!members.has(b) || (b.outgoing.has(a) && a.index > b.index)) continue;
        edges.push({ a, b, cross: a.parent !== b && b.parent !== a });
    }
    return { nodes: [center, ...others], edges };
}

// 布局求解与屏幕动画分开。只在布局变化或放下节点时求平衡位置，
// 悬停只改变样式；固定节点仍对相邻节点施加力，但自身不受力。
function simulate(g) {
    const { visible, edges, cfg, center, unit } = g;
    const scale = clamp(g.ry / 330, .45, 1.5);
    const repulsion = cfg.repelStrength * .86 * scale ** 2;
    const many = visible.length > 160;
    for (const n of visible) {
        const dx = n.tx - n.x, dy = n.ty - n.y;
        const len = Math.hypot(n.tx, n.ty) || 1, ux = n.tx / len, uy = n.ty / len;
        const tangent = dy * ux - dx * uy;
        const spring = (n.k === 3 ? .034 : .027) + (many ? .022 : 0);
        n.fx = spring * dx - .052 * tangent * uy - .007 * cfg.centerStrength * n.x;
        n.fy = spring * dy + .052 * tangent * ux - .007 * cfg.centerStrength * n.y;
    }
    function repel(a, b) {
        let x = a.x - b.x, y = a.y - b.y;
        if (!x && !y) { x = .1; y = .1; }
        const d2 = x * x + y * y;
        if (many && d2 > 110 ** 2) return;
        const d = Math.sqrt(d2);
        const near = a.radius + b.radius + 12 * unit;
        const f = (repulsion * (many ? 1 - d / 110 : 1) / Math.max(d, 12) + Math.max(0, near - d) * .3) / d;
        a.fx += x * f; a.fy += y * f;
        b.fx -= x * f; b.fy -= y * f;
    }
    if (!many) {
        for (let i = 1; i < visible.length; i++) for (let j = 0; j < i; j++) repel(visible[i], visible[j]);
    } else {
        const grid = new Map();
        for (const n of visible) {
            const x = Math.floor(n.x / 110), y = Math.floor(n.y / 110);
            const id = x * 100000 + y;
            for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
                const cell = grid.get(id + i * 100000 + j);
                if (cell) for (const other of cell) repel(n, other);
            }
            if (!grid.has(id)) grid.set(id, []);
            const bucket = grid.get(id);
            if (bucket.length < 48) bucket.push(n);
        }
    }
    for (const e of edges) {
        const { a, b } = e, dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || .01;
        const cross = e.cross && !g.local;
        const f = cfg.linkStrength * (cross ? .00055 : g.local ? .004 : .014) * (d - cfg.linkDistance * scale) / d;
        const fx = dx * f, fy = dy * f;
        a.fx += fx * a.mobility; a.fy += fy * a.mobility;
        b.fx -= fx * b.mobility; b.fy -= fy * b.mobility;
    }
    let speed = 0;
    for (const n of visible) {
        if (n.fixed || n === center) continue;
        n.vx = (n.vx + n.fx) * .76;
        n.vy = (n.vy + n.fy) * .76;
        const limit = Math.max(14, Math.hypot(n.tx - n.x, n.ty - n.y) * .15);
        const v = Math.hypot(n.vx, n.vy);
        if (v > limit) { n.vx *= limit / v; n.vy *= limit / v; }
        n.x += n.vx; n.y += n.vy;
        speed = Math.max(speed, v);
    }
    return speed;
}

function turn(a, b, c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

// 只统计直线相交和穿过节点的情况，不添加折点。
function routeEdges(visible, edges) {
    if (visible.length*edges.length > 55000) return "大图模式 · 按需显示名称";
    let crossings=0, hits=0;
    for (let i=0;i<edges.length;i++) {
        const {a,b,cross}=edges[i];
        if (!cross) for (let j=0;j<i;j++) {
            const f=edges[j];
            if (!f.cross && turn(a,b,f.a)*turn(a,b,f.b)<0 && turn(f.a,f.b,a)*turn(f.a,f.b,b)<0) crossings++;
        }
        const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
        for(const n of visible) {
            if(n===a||n===b) continue;
            const t=((n.x-a.x)*dx+(n.y-a.y)*dy)/d;
            if(t>0&&t<d&&Math.abs(turn(a,b,n))<d*n.radius){hits++;break;}
        }
    }
    return "层级线交叉 "+crossings+"　穿过节点 "+hits;
}

function labelLines(text) {
    const chars = Array.from(text);
    if (chars.length>36) text=chars.slice(0,35).join("")+"…";
    if (text.length<8) return [[text]];
    // 以括号、空白、连接词为优先断点；英文词和短括号整体换行。
    const words=text.match(/[（(][^()（）]{1,16}[)）]|[A-Za-z0-9]+|./gu) || [text];
    const candidates=[];
    for (let i=1; i<words.length; i++) {
        const a=words.slice(0,i).join("").trim(), b=words.slice(i).join("").trim();
        if (!a || !b || /^[、，。)）:：\/／]/.test(b) || /[（(]$/.test(a)) continue;
        const natural=/^[（(与和及]/.test(b) || /[的与及]$/.test(a) || /\s/.test(words[i-1]);
        const orphan=/^[\u3400-\u9fff]\s*[（(]/.test(b) || /[（(]$/.test(a);
        const score = Math.abs(a.length-b.length) - (natural ? 4 : 0) + (orphan ? 12 : 0);
        candidates.push({lines:[a,b],score});
    }
    candidates.sort((a,b)=>a.score-b.score);
    return [[text],...candidates.slice(0,2).map(c=>c.lines)];
}

function intersects(a, b) {
    return Math.abs(a.x-b.x)*2 < a.w + b.w + 6 && Math.abs(a.y-b.y)*2 < a.h + b.h + 5;
}

// 标签在屏幕空间中重新排版，按优先级尝试内、外、上下和换行等候选位置。
function placeLabels(g) {
    const { visible, ctx, area, cam, center, cfg, font, edges } = g;
    const width = area.w, height = area.h;
    const inside = n => n.sx >= -8 && n.sy >= -8 && n.sx <= width+8 && n.sy <= height+8;
    const sorted = visible.filter(inside).sort((a,b) =>
        (b === center) - (a === center) || a.k-b.k || b.degree-a.degree || b.title.length-a.title.length);
    const blocks = [], samples = [];
    for (const n of visible) { n.previous = n.label; n.label = null; }
    if (!cfg.labels) return;
    for (const n of sorted) {
        const d = 2*n.sr*(n===center ? 1.92 : n.k===1 ? 1.4 : 1)+2;
        blocks.push({x:n.sx, y:n.sy, w:d, h:d});
    }
    if (edges.length < 180) for (const e of edges) {
        const dx = e.b.sx-e.a.sx, dy = e.b.sy-e.a.sy;
        const steps = Math.min(80, Math.ceil(Math.hypot(dx,dy)/9));
        for (let i=1; i<steps; i++) samples.push({x:e.a.sx+dx*i/steps, y:e.a.sy+dy*i/steps, penalty:e.cross ? 3 : 9});
    }
    const budget = clamp(Math.floor(width*height/2100), 12, 260);
    const dense = sorted.length > budget;
    const compact = width < 620;
    let placed = 0;
    for (const n of sorted.slice(0, Math.min(650,budget*3))) {
        if (placed >= budget) break;
        if (n !== center && !g.local && (cam.z < .53 && n.k > 1 || cam.z < .72 && n.k > 2)) continue;
        if (n === center && !g.local && visible.length > 1) continue;
        const important = n === center || n.k === 1;
        const size = cfg.fontSize + (important ? 2 : 0) - (compact && cam.z < 1.2 ? 1 : 0)
            + clamp(Math.round(Math.log2(cam.z)*2), 0, 4);
        const face = (important ? "650 " : "500 ") + size + "px " + font;
        ctx.font = face;
        const side = n.sx >= area.cx ? 1 : -1, up = n.sy < area.cy ? -1 : 1;
        const offset = n.sr*(n===center ? 1.92 : n.k===1 ? 1.4 : 1) + 5;
        let best = null, min = Infinity;
        let variant=-1;
        for (const lines of labelLines(n.title)) {
            variant++;
            const w = Math.ceil(Math.max(...lines.map(l => ctx.measureText(l).width))) + 3;
            const lh = size + 4, h = lines.length * lh;
            const ax = w/2+offset, ay = h/2+offset;
            const positions = [[side*ax,0,0],[0,up*ay,2],[0,-up*ay,5],[-side*ax,0,8]];
            if (n.previous?.lines.join("") === lines.join("") && n.previous.face === face &&
                n.previous.lines.length === lines.length && Math.abs(n.previous.radius - n.sr) < .5) {
                positions.unshift([n.previous.dx, n.previous.dy, -7]);
            }
            if (!dense) for (const sign of [1,-1]) {
                positions.push([side*ax,sign*h*.58,5],[-side*ax,sign*h*.58,10],
                    [side*.18*w,sign*ay,5],[-side*.18*w,sign*ay,7],
                    [side*.32*w,sign*ay,7],[-side*.32*w,sign*ay,9],
                    [side*.44*w,sign*ay,10],[-side*.44*w,sign*ay,12]);
            }
            for (const [dx, dy, penalty] of positions) {
                const b = {x: n.sx+dx, y: n.sy+dy, w,h};
                if (b.x-w/2 < 6 || b.x+w/2 > width-6 || b.y-h/2 < area.top-5 || b.y+h/2 > height-area.bottom+5) continue;
                let cost = penalty + (lines.length-1)*9 + variant*2;
                if (w>145) cost += (w-145)*.15;
                if (Math.abs(dx)>75) cost += (Math.abs(dx)-75)*.48;
                if (cost >= min || blocks.some(m => intersects(b,m))) continue;
                for (const p of samples) {
                    if (Math.abs(p.x-b.x) < w/2 && Math.abs(p.y-b.y) < h/2) cost += p.penalty;
                    if (cost >= min) break;
                }
                if (cost < min) { min = cost; best = { ...b, dx,dy,lines,lh,face,radius:n.sr }; }
                if (!min) break;
            }
            if (!min) break;
        }
        if (best) { n.label = best; blocks.push(best); placed++; }
    }
}

function vector(parent, name, cls, attrs = {}) {
    const el = parent.ownerDocument.createElementNS("http://www.w3.org/2000/svg", name);
    if (cls) el.setAttribute("class", "kg-" + cls);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    parent.appendChild(el);
    return el;
}
const round = v => Math.round(v * 100) / 100;

function element(parent, tag, cls, text) {
    const el = parent.ownerDocument.createElement(tag);
    if (cls) el.className = "kg-" + cls;
    if (text != null) el.textContent = text;
    parent.appendChild(el);
    return el;
}
function icon(parent, name) {
    const span = element(parent, "span", "icon");
    setIcon(span, name);
    return span;
}
function button(parent, cls, title, symbol, caption, action) {
    const b = element(parent, "button", cls);
    b.type = "button";
    b.title = title;
    b.setAttribute("aria-label", title);
    if (symbol) icon(b, symbol);
    if (caption) element(b, "span", "caption", caption);
    b.onclick = action;
    return b;
}
function pressed(el, on) { el.setAttribute("aria-pressed", String(on)); }
function position(canvas,e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX-rect.left, y: e.clientY-rect.top };
}
function pair(points) {
    const [a,b] = points.values();
    return { x: (a.x+b.x)/2, y: (a.y+b.y)/2, d: Math.hypot(b.x-a.x,b.y-a.y) };
}

class GalaxyView extends ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.cfg = { ...plugin.settings };
        this.folded = new Set();
        this.expanded = new Set();
        this.pointers = new Map();
        this.visible = [];
        this.edges = [];
        this.cam = {x:0,y:0,z:1};
        this.frame = 0;
        this.nodeEls = new Map();
        this.edgeEls = new Map();
    }
    getViewType() { return VIEW; }
    getDisplayText() { return TITLE; }
    getIcon() { return "orbit"; }

    async onOpen() {
        const host = this.contentEl;
        host.replaceChildren();
        host.classList.add("kg-host");
        this.root = element(host, "div", "view");
        this.root.tabIndex = -1;
        this.doc = host.ownerDocument;
        this.win = this.doc.defaultView;
        this.still = this.win.matchMedia("(prefers-reduced-motion: reduce)");
        this.canvas = element(this.root, "div", "canvas");
        this.canvas.tabIndex = 0;
        this.canvas.setAttribute("aria-label", "星系图谱。拖动节点后自动固定，点击节点可解除固定。拖动空白处平移，滚轮缩放，按斜杠搜索，单击查看关系，双击打开笔记。");
        // Canvas 仅做字体宽度测量，整个可见视图由 SVG 和 HTML 排版。
        this.ctx = this.doc.createElement("canvas").getContext("2d");
        this.svg = vector(this.canvas, "svg", "sky", { width:"100%", height:"100%", "aria-hidden":"true" });
        this.wires = vector(this.svg, "g", "wires");
        this.stars = vector(this.svg, "g", "stars");
        this.labelsEl = element(this.canvas, "div", "labels");
        this.peek = element(this.canvas, "div", "peek");
        this.peek.hidden = true;
        this.makeBar();
        this.makeSettings();
        this.detail = element(this.root, "section", "detail");
        this.detail.hidden = true;
        this.message = element(this.root, "div", "message");
        this.message.hidden = true;
        this.bindInput();
        this.updateTheme();
        this.refresh();
        const observer = new this.win.ResizeObserver(() => this.resize());
        observer.observe(this.root);
        this.register(() => observer.disconnect());
        this.registerEvent(this.app.workspace.on("css-change", () => {
            this.updateTheme();
            this.dirtyLabels = true;
            this.schedule();
        }));
        for (const ev of ["create", "rename", "delete"]) {
            this.registerEvent(this.app.vault.on(ev, () => this.queueRefresh()));
        }
        for (const ev of ["changed", "resolved"]) {
            this.registerEvent(this.app.metadataCache.on(ev, () => this.queueRefresh()));
        }
        this.registerDomEvent(this.doc, "fullscreenchange", () => this.syncFull());
        this.registerDomEvent(this.win, "blur", () => this.cancelDrag());
        this.registerDomEvent(this.root, "keydown", e => this.keyboard(e));
    }
    async onClose() {
        this.closed = true;
        this.win?.clearTimeout(this.refreshTimer);
        this.win?.clearTimeout(this.settleTimer);
        this.win?.clearTimeout(this.hoverTimer);
        if (this.frame) this.win.cancelAnimationFrame(this.frame);
        if (this.doc?.fullscreenElement === this.root) await this.doc.exitFullscreen().catch(() => {});
        this.contentEl.classList.remove("kg-host");
        this.contentEl.replaceChildren();
    }
    queueRefresh() {
        if (this.closed) return;
        this.win.clearTimeout(this.refreshTimer);
        this.refreshTimer = this.win.setTimeout(() => this.refresh(), 250);
    }
    refresh(force = false) {
        if (this.closed) return;
        const graph = buildGraph(this.app);
        if (!force && this.graph?.signature === graph.signature) return;
        const first = !this.graph;
        const prev = this.graph?.map;
        if (prev) for (const n of graph.nodes) {
            const old = prev.get(n.id);
            if (old?.show) { n.x = old.x; n.y = old.y; n.show = true; }
        }
        this.cancelDrag();
        this.graph = graph;
        orderGalaxy(graph);
        for (const set of [this.folded,this.expanded]) for (const id of set) if (!graph.map.has(id)) set.delete(id);
        this.local = graph.map.get(this.local?.id) || null;
        this.picked = graph.map.get(this.picked?.id) || null;
        if (!this.local && this.camGoal) this.camGoal = null;
        this.tracking = graph.map.get(this.tracking?.id) || null;
        if (!this.picked) {
            this.detail.hidden = true;
            this.detail.replaceChildren();
        }
        this.hovered = null;
        this.lastHit = null;
        if (first && graph.nodes.length > 1200 && !this.plugin.configured) this.cfg.level = 2;
        this.syncSettings();
        this.layout(first);
        if (!this.matches.hidden) this.search();
    }
    updateTheme() {
        const style = this.win.getComputedStyle(this.root);
        this.font = style.fontFamily || "sans-serif";
        this.dark = this.root.closest(".theme-light") == null;
        this.palette = this.dark ? darkColors : lightColors;
        this.ink = this.dark ? "#fafaff" : "#393759";
    }
    color(n) {
        if (n.group === -1) return this.ink;
        return this.palette[n.group] || "hsl(" + (n.group * 137.5 % 360) + " 73% " + (this.dark ? "69%" : "37%") + ")";
    }

    makeBar() {
        const header = element(this.root, "div", "header");
        const brand = element(header, "div", "brand");
        icon(brand, "orbit");
        element(brand, "strong", "name", "starry-graph");
        this.stats = element(brand, "span", "stats");
        this.stats.setAttribute("aria-live", "polite");
        this.back = button(brand, "back", "返回全图 (Esc)", "arrow-left", "返回全图", () => this.focus(null));
        this.back.hidden = true;
        const tools = element(header, "div", "tools");
        const box = element(tools, "div", "search");
        icon(box, "search");
        this.query = element(box, "input", "query");
        this.query.type = "text";
        this.query.placeholder = "搜索笔记";
        this.query.setAttribute("aria-label", "搜索名称、路径、别名或标签");
        this.query.autocomplete = "off";
        this.query.spellcheck = false;
        this.slash = element(box, "kbd", "slash", "/");
        this.clear = button(box, "mini", "清空搜索", "x", null, () => {
            this.closeSearch();
            this.query.focus();
        });
        this.clear.hidden = true;
        this.gear = button(tools, "gear", "力度与布局", "sliders-horizontal", "力度与布局",
            () => this.showSettings(this.panel.hidden));
        this.gear.setAttribute("aria-expanded","false");
        this.matches = element(this.root, "section", "matches");
        this.matches.setAttribute("aria-label", "搜索结果");
        this.matches.hidden = true;
        this.query.onfocus = () => {
            this.showSettings(false);
            this.select(null);
            if (this.query.value) this.search();
        };
        this.query.oninput = () => this.search();

        const footer = element(this.root, "div", "footer");
        const legend = element(footer, "div", "legend");
        for (const [shape, label] of [["domain","领域"], ["group","分类"], ["page","笔记"]]) {
            const key = element(legend, "span", "key");
            element(key, "i", shape);
            element(key, "span", "", label);
        }
        this.linkKey = button(legend, "key", "显示或隐藏非层级双链", null, null,
            () => this.update("relations", !this.cfg.relations));
        element(this.linkKey, "i", "dashes");
        element(this.linkKey, "span", "", "双链");
        const controls = element(footer, "div", "controls");
        const zoom = element(controls, "div", "zoom");
        this.minus = button(zoom, "tool", "缩小 (-)", "minus", null, () => this.zoom(1/1.22));
        this.percent = button(zoom, "percent", "恢复 100% 并居中", null, null, () => this.home());
        this.plus = button(zoom, "tool", "放大 (+)", "plus", null, () => this.zoom(1.22));
        element(zoom, "span", "divider");
        button(zoom, "tool", "适应窗口 (0)", "scan", null, () => this.fit());
        this.full = button(controls, "full", "全屏 (F)", "maximize-2", null, () => this.fullscreen());
        this.full.hidden = !this.doc.fullscreenEnabled || !this.root.requestFullscreen;
    }
    makeSettings() {
        this.panel = element(this.root, "section", "settings");
        const title = element(this.panel, "div", "panelhead");
        element(title, "strong", "", "力度与布局");
        button(title, "reset", "恢复默认设置", "rotate-ccw", "恢复默认", () => {
            this.cfg = { ...defaults };
            this.expanded.clear(); this.folded.clear();
            this.plugin.pins.delete(this.scopeID());
            this.plugin.persist(this.cfg);
            this.syncSettings();
            this.home();
            this.layout(true);
        });
        button(title, "mini", "关闭布局面板", "x", null, () => this.showSettings(false));
        this.panel.hidden = true;
        this.fields = {};
        const split = () => element(this.panel, "div", "rule");
        const range = key => {
            const [title, min, max, step] = sliders[key];
            const label = element(this.panel, "label", "field");
            const row = element(label, "span", "row", title);
            const output = element(row, "output");
            const input = element(label, "input", "range");
            Object.assign(input, {type: "range", min, max, step});
            input.setAttribute("aria-label", title);
            input.oninput = () => this.update(key, Number(input.value));
            this.fields[key] = { input, output };
        };
        const segment = (key, title, options) => {
            const row = element(this.panel, "div", "row", title);
            const container = element(row, "div", "seg");
            const buttons = options.map(([value, name]) => {
                const b = button(container, "option", name, null, name, () => this.update(key, value));
                return {b, value};
            });
            this.fields[key] = { row, buttons };
        };
        this.releaseAll = button(this.panel, "release", "恢复当前图谱所有节点的自动布局", "pin-off", null, () => this.unpin());
        this.releaseText = element(this.releaseAll, "span", "caption");
        segment("level", "展开层级", [[1,"领域"],[2,"分类"],[3,"全部"]]);
        segment("shape", "图谱形状", [[1,"正圆"],[0,"椭圆"]]);
        for (const [key, name] of [["relations","显示双链"], ["labels","节点名称"]]) {
            const row = element(this.panel, "label", "row", name);
            const input = element(row, "input", "check");
            input.type = "checkbox";
            input.onchange = () => this.update(key, input.checked);
            this.fields[key] = { input, row };
        }
        range("fontSize");
        split();
        for (const key of ["centerStrength", "repelStrength", "linkStrength", "linkDistance"]) range(key);
        split();
        for (const key of ["compact", "twist", "rotate"]) range(key);
        split();
        const actions = element(this.panel, "div", "row");
        this.quality = element(actions, "span", "quality");
        button(actions, "reset", "重播展开动画", "play", "重播", () => { this.home(); this.layout(true); });
    }
    syncSettings() {
        for (const [key, field] of Object.entries(this.fields)) {
            const value = this.cfg[key];
            if (field.buttons) {
                for (const { b, value:v } of field.buttons) {
                    pressed(b, value === v && (key !== "level" || !this.folded.size && !this.expanded.size));
                }
            } else if (field.output) {
                field.input.value = String(value);
                const [,min,max,step,suffix] = sliders[key];
                field.output.textContent = value.toFixed(step < 1 ? 2 : 0) + (suffix || "");
                field.input.style.setProperty("--kg-pct", (value-min)/(max-min)*100+"%");
            } else field.input.checked = value;
        }
        this.fields.level.row.hidden = this.fields.relations.row.hidden = !!this.local;
        this.linkKey.disabled = !!this.local;
        this.linkKey.title = this.local ? "局部图显示全部已解析链接" : "显示或隐藏非层级双链";
        pressed(this.linkKey, !!this.local || this.cfg.relations);
    }
    showSettings(on) {
        if (on === !this.panel.hidden) return;
        if (on) { this.closeSearch(); this.select(null); }
        this.panel.hidden = !on;
        this.gear.setAttribute("aria-expanded",String(on));
        // 浮层不挤压画布，开关设置时不移动节点。
    }
    update(key, value) {
        this.cfg[key] = value;
        if (key === "level") { this.folded.clear(); this.expanded.clear(); this.home(); }
        this.plugin.persist(this.cfg);
        this.syncSettings();
        if (key === "labels" || key === "fontSize") { this.dirtyLabels = true; this.schedule(); }
        else this.layout();
    }

    search() {
        const q = this.query.value.trim().toLowerCase();
        this.slash.hidden = !!q;
        this.clear.hidden = !q;
        this.matches.hidden = !q;
        this.matches.replaceChildren();
        this.resultIndex = 0;
        if (!q) return;
        const parts = q.split(/\s+/);
        const score = n => n.name.toLowerCase() === q ? 0 : n.name.toLowerCase().startsWith(q) ? 1 :
            n.name.toLowerCase().includes(q) ? 2 : n.aliases.some(a => a.toLowerCase().includes(q)) ? 3 : 4;
        const results = this.graph.nodes.filter(n => parts.every(part => n.search.includes(part)))
            .sort((a,b) => score(a)-score(b) || byName(a,b)).slice(0, 40);
        for (const n of results) {
            const b = button(this.matches, "result", n.id, null, null, () => this.reveal(n));
            this.dot(b,n);
            const col = element(b, "span", "info");
            element(col, "span", "", n.name);
            element(col, "small", "", n.folder || (n.file ? "根目录" : "文件夹") + " · " + types[n.k]);
        }
        if (results.length) this.matches.firstChild.classList.add("is-selected");
        else element(this.matches, "div", "empty", "未找到匹配的节点");
    }
    closeSearch() {
        this.matches.hidden = true;
        this.matches.replaceChildren();
        this.query.blur();
        this.query.value = "";
        this.clear.hidden = true;
        this.slash.hidden = false;
    }
    reveal(n) {
        this.closeSearch();
        this.showSettings(false);
        this.local = null;
        for (let p = n; p; p = p.parent) {
            if (p.k > this.cfg.level) this.expanded.add(p.id);
            if (p !== n) this.folded.delete(p.id);
        }
        this.syncSettings();
        this.layout();
        this.camGoal = null;
        this.cam.z = Math.max(this.cam.z, 1);
        this.cam.x = -n.x*this.cam.z;
        this.cam.y = -n.y*this.cam.z;
        this.tracking = n;
        this.select(n);
        this.canvas.focus({preventScroll:true});
    }
    toggle(n) {
        if (!n.kids.length || this.local) return;
        if (n.collapsed) {
            this.folded.delete(n.id);
            const queue = [...n.kids];
            for (const k of queue) {
                if (k.k > this.cfg.level) this.expanded.add(k.id);
                if (!this.folded.has(k.id)) for (const c of k.kids) queue.push(c);
            }
        } else this.folded.add(n.id);
        this.select(null);
        this.syncSettings();
        this.layout();
    }
    focus(n) {
        if (n && !n.file) return;
        this.closeSearch();
        this.showSettings(false);
        this.select(null);
        this.local = n;
        this.syncSettings();
        this.home();
        this.layout(true);
        this.canvas.focus({preventScroll:true});
    }
    async openNote(n) {
        if (!n?.file) return;
        const file = this.app.vault.getAbstractFileByPath(n.id);
        if (!(file instanceof TFile)) {
            new Notice("笔记路径已变化，正在更新图谱。");
            this.queueRefresh();
            return;
        }
        if (this.doc.fullscreenElement === this.root) await this.doc.exitFullscreen();
        await this.app.workspace.getLeaf("tab").openFile(file);
    }
    dot(parent, n) {
        const dot = element(parent, "i", n.k === 3 ? "page" : "group");
        dot.style.setProperty("--kg-dot", this.color(n));
    }
    select(n) {
        if (n) this.showSettings(false);
        this.tracking = this.tracking === n ? n : null;
        this.clearHover();
        this.picked = n;
        this.detail.hidden = !n;
        this.detail.replaceChildren();
        if (n) {
            this.closeSearch();
            this.makeDetail(n);
            this.positionDetail();
        }
        this.schedule();
    }
    makeDetail(n) {
        const panel = this.detail;
        const head = element(panel, "div", "panelhead");
        const type = element(head, "span", "type");
        this.dot(type,n);
        const caption = !n.file ? n === this.graph.root ? "知识库" : "文件夹" : types[n.k];
        element(type, "span", "", caption + (n.file ? " · " + n.incoming.size + " 入链 · " + n.outgoing.size + " 出链" :
            " · " + n.kids.length + " 个分支"));
        button(head, "mini", "关闭 (Esc)", "x", null, () => this.select(null));
        element(panel, "strong", "title", n.name);
        const crumbs = [];
        for (let p=n.parent; p && p !== this.graph.root; p=p.parent) crumbs.unshift(p.title);
        element(panel, "div", "crumb", crumbs.join("  /  ") || (n === this.graph.root ?
            this.graph.count + " 篇笔记 · " + this.graph.links.length + " 条非层级双链" : this.graph.root.name));
        const actions = element(panel, "div", "actions");
        if (n.file) button(actions, "primary", "在新标签页打开笔记", "arrow-up-right", "打开笔记", () => this.openNote(n));
        if (n.kids.length && !this.local) button(actions, "secondary", "展开或折叠分支",
            n.collapsed ? "plus" : "minus", n.collapsed ? "展开分支" : "折叠分支", () => this.toggle(n));
        if (n.fixed) button(panel, "scope", "让此节点重新参与自动布局", "pin-off", "解除固定", () => this.unpin(n));
        if (n.file) {
            const local = this.local === n;
            button(panel, "scope", local ? "返回全图" : "只看此笔记的入链和出链",
                local ? "arrow-left" : "focus", local ? "返回全图" : "聚焦关联", () => this.focus(local ? null : n));
        }
        const related = [...new Set([...n.incoming,...n.outgoing])].sort(byName);
        if (!related.length) return;
        const list = element(panel, "div", "related");
        for (const dest of related.slice(0, 80)) {
            const mutual = n.incoming.has(dest) && n.outgoing.has(dest);
            const out = n.outgoing.has(dest);
            const direction = mutual ? "互链" : out ? "出链" : "入链";
            const b = button(list,"related-item",direction + " · " + dest.id, null, null, () => {
                if (this.local) this.focus(dest);
                else this.reveal(dest);
            });
            this.dot(b, dest);
            element(b, "span", "clip", dest.name);
            element(b, "small", "direction", direction);
        }
        if (related.length > 80) element(list,"div","empty","另有 " + (related.length-80) + " 篇 · 可在局部图查看");
    }
    positionDetail() {
        if (!this.picked || this.detail.hidden || !this.area) return;
        const { cx, cy, w, h, top, bottom } = this.area;
        const { offsetWidth: pw, offsetHeight: ph } = this.detail;
        const x = cx + this.cam.x + this.picked.x*this.cam.z;
        const y = cy + this.cam.y + this.picked.y*this.cam.z;
        const side = w >= 660;
        const left = side ? (x + pw + 40 < w ? x+30 : x-pw-30) : (w-pw)/2;
        const upper = Math.max(top,h-bottom-ph);
        this.detail.style.left = clamp(left, 9, Math.max(9,w-pw-9)) + "px";
        this.detail.style.top = (side ? clamp(y-ph*.45, top, upper) : y > cy ? top : upper) + "px";
    }

    // 坐标保存在图谱空间里，不记录平移、缩放或屏幕绝对坐标。
    // 全图与每一张局部图互不影响，改变窗口大小时按比例恢复位置。
    scopeID() { return this.local?.id || "@all"; }
    updatePins() {
        const count = this.plugin.pins.get(this.scopeID())?.size || 0;
        this.releaseAll.hidden = !count;
        this.releaseText.textContent = "解除全部固定 · " + count;
    }
    unpin(n) {
        if (n) this.plugin.pins.get(this.scopeID())?.delete(n.id);
        else this.plugin.pins.delete(this.scopeID());
        this.plugin.persist(this.cfg);
        this.select(null);
        this.layout();
    }
    pin(n, x, y) {
        const scope = this.scopeID();
        if (!this.plugin.pins.has(scope)) this.plugin.pins.set(scope, new Map());
        const pins = this.plugin.pins.get(scope);
        pins.set(n.id, [x/this.area.w, y/this.area.h]);
        n.fixed = true;
        n.x = n.gx = n.tx = x;
        n.y = n.gy = n.ty = y;
        n.ui.el.classList.add("is-pinned");
        n.vx = n.vy = n.delay = 0;
        this.plugin.persist(this.cfg);
        this.updatePins();
    }
    resize() {
        if (!this.graph || this.closed) return;
        const w = this.root.clientWidth, h = this.root.clientHeight;
        if (w > 0 && h > 0 && (w !== this.width || h !== this.height || this.dpr !== this.pixelRatio())) this.layout();
    }
    pixelRatio() { return clamp(this.win.devicePixelRatio || 1, 1, 2.5); }
    layout(replay = false) {
        const { graph, cfg, local } = this;
        this.width = this.root.clientWidth;
        this.height = this.root.clientHeight;
        if (!this.width || !this.height) { this.width = 0; return; }
        const w = this.width;
        const h = this.height;
        const top = Math.min(h*.21, this.width < 620 ? 57 : 70);
        const bottom = Math.min(h*.2, this.width < 620 ? 53 : 66);
        this.area = { cx:w/2, cy:(top + h - bottom)/2, w, h, top, bottom };
        this.dpr = this.pixelRatio();
        const pins = this.plugin.pins.get(this.scopeID());
        this.updatePins();
        const old = new Set(graph.nodes.filter(n => n.show));
        for (const n of graph.nodes) {
            n.show = false; n.collapsed = false; n.degree = 0;
        }
        this.center = local || graph.root;
        if (local) {
            const view = neighborhood(local);
            this.visible = view.nodes; this.edges = view.edges;
            for (const n of this.visible) n.show = true;
        } else {
            for (const n of graph.nodes) {
                n.show = !n.parent || n.parent.show && !this.folded.has(n.parent.id) &&
                    (n.k <= cfg.level || this.expanded.has(n.id));
            }
            this.visible = graph.nodes.filter(n => n.show);
            this.edges = graph.tree.filter(e => e.b.show);
            if (cfg.relations) for (const e of graph.links) if (e.a.show && e.b.show) this.edges.push(e);
            for (const n of this.visible) n.collapsed = n.kids.some(child => !child.show);
        }
        for (const e of this.edges) {
            e.a.degree++; e.b.degree++;
        }
        const count = this.visible.length;
        const usable = Math.max(32, h-top-bottom);
        const aspect = cfg.shape ? 1 : clamp(w/Math.max(1,h)*.91, .67, 1.52);
        const avail = Math.max(33, Math.min((w*.5-clamp(w*.09, 26, 112))/aspect, usable*.465));
        this.ry = avail * (1.14 - cfg.compact*.00225);
        this.rx = this.ry * aspect;
        this.unit = clamp(Math.min(this.rx,this.ry)/302,.68,1.16) * clamp(Math.sqrt(120/count),.5,1);
        const many = count > 500;
        const onlyFirst = !this.visible.some(n => n.parent && n.parent !== this.center);
        if (!local && onlyFirst) {
            let slot = 0;
            for (const n of graph.root.kids) if (n.show) n.slot = slot++;
        }
        if (this.grip) this.cancelDrag();
        let slot = 0;
        for (let i=0; i<count; i++) {
            const n = this.visible[i];
            let r = n.distance, angle = n.angle;
            if (local) {
                r = i === 0 ? 0 : count > 18 ? .67 + (i%2) * .29 : .96;
                angle = count === 3 ? (i === 1 ? 211 : -31) : -90 + (i-1) * 360 / Math.max(1,count-1);
            } else if (onlyFirst && i) {
                r = count > 16 ? .9 : .68;
                angle = n.slot * 360 / Math.max(1,count-1) - 90;
            } else if (cfg.level === 2 && i) {
                r = Math.min(1, r + (n.k===1 ? .04 : .08));
            }
            if (count > 100 && i && (local || onlyFirst)) {
                // 稠密星形图改用黄金角多环分布，避免所有端点挤在同一圆周。
                angle = i * 137.507764;
                r = Math.sqrt(.035 + .965*(i-1)/(count-1));
            }
            r -= (cfg.compact-50)*.003*r*(1-r);
            const a = DEG*(angle + cfg.rotate - cfg.twist*(1-r));
            n.tx = this.rx*r*Math.cos(a);
            n.ty = this.ry*r*Math.sin(a);
            n.mobility = Math.min(1, 5/Math.max(1,n.degree));
            const base = n === this.center ? 13 : [11,10,6,7.5][n.k];
            const factor = n.size > 0 ? clamp(Math.sqrt(n.size/[300,220,160,100][n.k]),.78,1.28) : 1;
            n.radius = base*factor*this.unit;
            const saved = pins?.get(n.id);
            n.fixed = !!saved;
            if (saved) {
                n.tx = saved[0]*w;
                n.ty = saved[1]*h;
            }
            if (replay || !old.has(n) || this.still.matches || many || n.fixed) {
                const origin = !replay && !local && n.parent && old.has(n.parent) ? n.parent : null;
                const f = this.still.matches || many || n.fixed ? 1 : .07;
                n.x = (origin?.x || 0)*(1-f) + n.tx*f;
                n.y = (origin?.y || 0)*(1-f) + n.ty*f;
                n.vx = n.vy = 0;
                n.delay = f === 1 ? 0 : (n === this.center ? 0 : (local ? .045 : n.k*.045) + (slot++ % 7)*.008);
                if (!old.has(n) || replay) n.label = null;
            }
        }
        this.back.hidden = !local;
        this.root.classList.toggle("kg-local", !!local);
        const msg = !graph.count ? "库中还没有 Markdown 笔记" : local && count === 1 ? "这篇笔记还没有已解析的入链或出链" :
            !local && count === 1 && graph.nodes.length > 1 && !this.folded.has(graph.root.id) ? "当前层级没有分支，请在「力度与布局」中选择全部" : "";
        this.message.hidden = !msg;
        this.message.textContent = msg;
        const stats = (local ? "局部 · " : "") + count + " 个节点  ·  " + this.edges.length + " 条连接";
        if (this.stats.textContent !== stats) this.stats.textContent = stats;
        this.stats.title = graph.count + " 篇 Markdown 笔记 · 当前显示 " + this.edges.filter(e=>e.cross).length + " 条非层级双链";
        this.clearHover();
        if (this.picked) this.select(this.picked.show ? this.picked : null);
        if (this.tracking && !this.tracking.show) this.tracking = null;
        this.solve();
        this.syncScene(replay);
        this.dirtyLabels = true;
        this.schedule();
    }
    schedule() {
        if (this.frame || this.closed || !this.width) return;
        this.frame = this.win.requestAnimationFrame(now => this.tick(now));
    }
    solve() {
        // 算出平衡态再缓动到目标，渲染帧率不再决定弹簧速度。
        const count = this.visible.length;
        for (const n of this.visible) {
            n.origin = [n.x,n.y,n.vx,n.vy];
            n.x = n.tx; n.y = n.ty;
            n.vx = n.vy = 0;
        }
        const passes = count <= 105 ? 56 : count <= 260 ? 20 : count <= 550 ? 6 : 0;
        for (let i=0; i<passes; i++) if (simulate(this)<.008) break;
        this.quality.textContent = routeEdges(this.visible, this.edges);
        for (const n of this.visible) {
            n.gx = n.x; n.gy = n.y;
            n.arrival = Math.hypot(n.gx-n.origin[0], n.gy-n.origin[1]);
            if (!n.fixed && !this.still.matches && count<=550) {
                [n.x,n.y,n.vx,n.vy] = n.origin;
            } else {
                n.vx = n.vy = 0;
            }
            n.origin = null;
        }
        this.moving = true;
        this.schedule();
    }
    // 解析的临界阻尼弹簧：经过同样时间，60 Hz 和 144 Hz 的位置相同。
    advance(n, tx, ty, dt, speed) {
        if (n.delay > 0) {
            n.delay = Math.max(0, n.delay-dt);
            return true;
        }
        const dx = n.x-tx, dy = n.y-ty;
        if (this.still.matches || (Math.abs(dx)+Math.abs(dy)<.035 && Math.abs(n.vx)+Math.abs(n.vy)<.5)) {
            n.x=tx; n.y=ty; n.vx=n.vy=0;
            return false;
        }
        const decay = Math.exp(-speed * dt);
        const ax = n.vx + speed*dx, ay = n.vy + speed*dy;
        n.x = tx + (dx + ax*dt)*decay;
        n.y = ty + (dy + ay*dt)*decay;
        n.vx = (n.vx - speed*ax*dt)*decay;
        n.vy = (n.vy - speed*ay*dt)*decay;
        return true;
    }
    tick(now) {
        this.frame = 0;
        if (this.closed || !this.width || !this.root.clientWidth) { this.width = 0; return; }
        const elapsed = (now - this.clock)/1000;
        const dt = elapsed > 0 && elapsed < .1 ? Math.min(.05,elapsed) : 1/60;
        this.clock = now;
        const wasMoving = this.moving;
        let moving = false;
        if (wasMoving || this.grip) for (const n of this.visible) {
            const grip = this.grip;
            if (grip?.n === n) {
                n.x = grip.x; n.y = grip.y;
                n.vx = n.vy = 0;
                continue;
            }
            if (n.fixed) continue;
            let tx=n.gx, ty=n.gy;
            if (grip && n.pull) {
                tx += (grip.x-grip.baseX)*n.pull;
                ty += (grip.y-grip.baseY)*n.pull;
            }
            if (this.advance(n, tx, ty, dt, grip ? 21 : 12.5)) moving = true;
        }
        this.moving = moving;
        if (this.tracking) {
            this.cam.x = -this.tracking.x*this.cam.z;
            this.cam.y = -this.tracking.y*this.cam.z;
        }
        if (this.camGoal) {
            const goal = this.camGoal;
            const blend = this.still.matches ? 1 : 1-Math.exp(-21*dt);
            for (const k of ["x","y","z"]) this.cam[k] += (goal[k]-this.cam[k])*blend;
            if (Math.abs(goal.x-this.cam.x)+Math.abs(goal.y-this.cam.y)+Math.abs(goal.z-this.cam.z)*300 < .12) {
                this.cam = goal;
                this.camGoal = null;
                this.dirtyLabels = true;
            }
        }
        if (!this.grip && !moving && wasMoving) this.dirtyLabels = true;
        this.draw();
        if (moving || this.camGoal) this.schedule();
    }
    highlights(active) {
        if (!active) return null;
        const lit = new Set([active]), family = new Set([active]), chain = new Set();
        if (!this.local) {
            for (let p = active; p.parent; p = p.parent) { chain.add(p); lit.add(p.parent); }
            for (const p of family) for (const c of p.kids) if (c.show) { family.add(c); lit.add(c); }
        }
        for (const {a,b} of this.edges) {
            if (a === active) lit.add(b);
            if (b === active) lit.add(a);
        }
        return { lit, family, chain };
    }
    // 同一节点和同一条边始终复用同一个元素。移动鼠标不会清空画布、
    // 重建文字或重算标签，也不存在从标签切换到图形时的鼠标穿透。
    syncScene(replay) {
        const show = new Set(this.visible.map(n=>n.id));
        const keys = new Set();
        const animate = !this.still.matches && this.visible.length < 220;
        for (const [id,ui] of this.nodeEls) {
            if (show.has(id)) continue;
            this.nodeEls.delete(id);
            ui.text?.remove();
            const old = ui.el;
            if (!animate) { old.remove(); continue; }
            const parent = this.graph.map.get(id)?.parent;
            const target = parent?.show ? parent : this.center;
            const end = "translate(" + (this.area.cx+this.cam.x+target.x*this.cam.z) + "px," +
                (this.area.cy+this.cam.y+target.y*this.cam.z) + "px) scale(.1)";
            const anim = old.animate([{opacity:1},{opacity:0,transform:end}],
                {duration:310,easing:"cubic-bezier(.35,0,.25,1)",fill:"forwards"});
            anim.onfinish = () => old.remove();
        }
        for (const e of this.edges) {
            const key = e.a.index + ":" + e.b.index + ":" + Number(e.cross);
            keys.add(key);
            let ui = this.edgeEls.get(key);
            if (!ui) {
                const el = vector(this.wires,"g","wire");
                const line = vector(el,"path","line");
                ui = { el, line };
                this.edgeEls.set(key,ui);
            }
            e.ui = ui;
            ui.el.classList.toggle("is-cross",e.cross);
            ui.el.classList.toggle("is-arm",!!this.local && (e.a===this.center || e.b===this.center));
            ui.el.classList.toggle("is-stem",!e.cross && e.a===this.center);
            ui.el.style.setProperty("--branch", this.color(e.b === this.center ? e.a : e.b));
        }
        for (const [key,ui] of this.edgeEls) if (!keys.has(key)) {
            ui.el.remove();
            this.edgeEls.delete(key);
        }
        for (const n of this.visible) {
            const center = n === this.center, leaf = !center && n.k===3;
            const form = center ? "sun" : leaf ? "diamond" : n.k===1 ? "domain" : "planet";
            let ui = this.nodeEls.get(n.id);
            const enter = !ui || replay;
            n.intro = animate && enter;
            if (!ui) {
                ui = {el:vector(this.stars,"g","star"), form:""};
                this.nodeEls.set(n.id,ui);
            }
            n.ui = ui;
            if (ui.form !== form) {
                ui.el.replaceChildren();
                ui.form = form;
                ui.el.setAttribute("class","kg-star kg-"+form);
                vector(ui.el,"circle","aura",{r:1.8});
                vector(ui.el,"circle","ring",{r:1.46});
                if (center) {
                    vector(ui.el,"circle","outer",{r:1.92});
                    vector(ui.el,"circle","moon",{cx:1.32,cy:-1.394,r:.14});
                }
                if (leaf) {
                    vector(ui.el,"path","body",{d:"M0 -1.09 .98 0 0 1.09 -.98 0Z"});
                    vector(ui.el,"path","facet",{d:"M0 -1.09 .98 0 0 .14 -.98 0Z"});
                } else {
                    vector(ui.el,"circle","body",{r:1});
                }
                vector(ui.el,"circle","anchor",{cx:.87,cy:-.87,r:.38});
                vector(ui.el,"path","plus",{d:"M-.43 0H.43M0 -.43V.43"});
            }
            ui.el.style.setProperty("--tint",this.color(n));
            ui.el.classList.toggle("is-pinned",n.fixed);
            ui.el.classList.toggle("is-folded",n.collapsed);
            if (animate && enter) ui.el.animate([{opacity:0},{opacity:1}],
                {duration:340, delay:1000*(n.delay||0),fill:"backwards"});
        }
        this.needFocus = true;
    }
    screen(targets = false) {
        const {cam,area} = this;
        const ox = area.cx+cam.x, oy = area.cy+cam.y;
        for (const n of this.visible) {
            n.sx = ox+(targets?n.gx:n.x)*cam.z;
            n.sy = oy+(targets?n.gy:n.y)*cam.z;
            n.sr = clamp(n.radius*Math.pow(cam.z,.83),2.25,32);
        }
    }
    wire({a,b,ui}) {
        const d="M"+round(a.sx)+" "+round(a.sy)+"L"+round(b.sx)+" "+round(b.sy);
        if (d!==ui.d) { ui.line.setAttribute("d",d); ui.d=d; }
    }
    paintFocus() {
        const active = this.picked || this.hovered;
        if (this.painted === active && this.paintedChoice === this.picked && !this.needFocus) return;
        this.paintedChoice = this.picked;
        const bright = this.highlights(active);
        this.painted = active;
        this.needFocus = false;
        for (const n of this.visible) {
            const {el,text} = n.ui;
            const hot = n===active;
            const dim = !!bright && !bright.lit.has(n);
            el.classList.toggle("is-hot",hot);
            el.classList.toggle("is-near",!!active && !dim);
            el.classList.toggle("is-muted",dim);
            text?.classList.toggle("is-hot",hot);
            text?.classList.toggle("is-muted",dim && !!this.picked);
        }
        for (const {a,b,cross,ui} of this.edges) {
            const direct = a===active || b===active;
            const lit = !bright || direct || bright.family.has(a) && bright.family.has(b) || !cross && bright.chain.has(b);
            ui.el.classList.toggle("is-hot",direct);
            ui.el.classList.toggle("is-muted",!lit);
            if (direct) ui.el.style.setProperty("--hot",this.color(active));
        }
    }
    draw() {
        const {area,cam} = this;
        if (this.dirtyLabels) {
            this.screen(this.moving && !this.grip && !this.tracking);
            placeLabels(this);
            this.dirtyLabels = false;
            this.needFocus = true;
            for (const n of this.visible) {
                const {ui,label:b} = n;
                if (!b) {
                    if (ui.text) ui.text.hidden=true;
                    continue;
                }
                if (!ui.text) ui.text=element(this.labelsEl,"div","label");
                const t=ui.text, value=b.lines.join("\n");
                t.hidden=false;
                if (t.textContent!==value) t.textContent=value;
                t.style.font=b.face;
                t.style.lineHeight=b.lh+"px";
                const half = Math.ceil(b.w/2)+3;
                t.style.width=(half*2)+"px";
                t.style.marginLeft=-half+"px";
                t.style.setProperty("--tint",this.color(n));
                t.classList.toggle("is-domain",n.k===1);
                t.classList.toggle("is-center",n===this.center);
            }
        }
        this.screen();
        this.paintFocus();
        for (const e of this.edges) this.wire(e);
        for (const n of this.visible) {
            const {sx,sy,sr,ui,label:b} = n;
            const tr="translate("+round(sx)+" "+round(sy)+") scale("+round(sr)+")";
            if (tr!==ui.tr) { ui.el.setAttribute("transform",tr); ui.tr=tr; }
            if (b && ui.text) {
                // 字体始终以 CSS 像素排版；禁止通过 scale 或纹理放大文字。
                const x = Math.round((sx+b.dx)*this.dpr)/this.dpr;
                const y = Math.round((sy+b.dy-b.h*.5)*this.dpr)/this.dpr;
                if (x!==ui.x) { ui.text.style.left=x+"px"; ui.x=x; }
                if (y!==ui.y) { ui.text.style.top=y+"px"; ui.y=y; }
                if (n.intro && (!this.moving || this.grip || Math.hypot(n.gx-n.x,n.gy-n.y)<Math.max(8,n.arrival*.28))) {
                    n.intro = false;
                }
                ui.text.style.opacity = n.intro ? "0" : "";
            }
        }
        const hover = this.hovered;
        this.peek.hidden = !hover || !!hover.label || !!this.picked || !!this.grip;
        if (!this.peek.hidden) {
            this.peek.textContent = hover.name;
            const half = Math.min(area.w/2,this.peek.offsetWidth/2+8);
            this.peek.style.left = clamp(hover.sx,half,area.w-half)+"px";
            this.peek.style.top = (hover.sy>area.top+42 ? hover.sy-hover.sr-42 : hover.sy+hover.sr+9)+"px";
        }
        if (this.picked) this.positionDetail();
        const value = Math.round(cam.z*100) + "%";
        if (this.percent.textContent!==value) this.percent.textContent=value;
        this.minus.disabled = cam.z<=.15; this.plus.disabled = cam.z>=7;
    }
    clearHover() {
        this.win.clearTimeout(this.hoverTimer);
        this.pendingHover = this.hovered = null;
        this.canvas.classList.remove("kg-point");
    }
    hoverAt(p) {
        if (this.picked || this.grip || this.pointers.size) return;
        let next = p ? this.hit(p) : null;
        const last = this.hovered;
        if (last && p && !next) {
            const dx=p.x-last.sx, dy=p.y-last.sy, b=last.label;
            if (Math.hypot(dx,dy)<Math.max(17,last.sr+10) ||
                b && Math.abs(dx-b.dx)<b.w/2+7 && Math.abs(dy-b.dy)<b.h/2+7) next=last;
        }
        this.canvas.classList.toggle("kg-point",!!next);
        if (next===this.pendingHover) return;
        this.win.clearTimeout(this.hoverTimer);
        this.pendingHover=next;
        if (next===last) return;
        this.hoverTimer=this.win.setTimeout(() => {
            if (this.closed || this.picked || this.pointers.size || next && !next.show) return;
            this.hovered=next;
            this.schedule();
        }, next ? 55 : 125);
    }
    hit(p) {
        let best = null, dist = Infinity, label = null;
        for (const n of this.visible) {
            const dx = p.x - n.sx, dy = p.y - n.sy;
            const d = dx*dx + dy*dy;
            if (d < dist && d <= Math.max(11,n.sr+5)**2) { dist = d; best = n; }
            const b = n.label;
            if (b && Math.abs(dx-b.dx) <= b.w/2+1 && Math.abs(dy-b.dy) <= b.h/2+1) label = n;
        }
        return best || label;
    }
    home() {
        this.select(null);
        this.camGoal = null;
        this.cam = { x:0, y:0, z:1 };
        this.dirtyLabels = true;
        this.schedule();
    }
    fit() {
        this.select(null);
        if (this.visible.length < 2) { this.home(); return; }
        const { w,h,top,bottom, cx,cy } = this.area;
        let left = Infinity, right = -Infinity, highest = Infinity, lowest = -Infinity;
        for (const n of this.visible) {
            left = Math.min(left,n.x-n.radius); right = Math.max(right,n.x+n.radius);
            highest = Math.min(highest,n.y-n.radius); lowest = Math.max(lowest,n.y+n.radius);
        }
        const z = clamp(Math.min(.83*w/(right-left), .88*(h-top-bottom)/(lowest-highest)), .15, 3);
        this.camGoal = { x:w/2-cx-(left+right)*z/2, y:(top+h-bottom)/2-cy-(highest+lowest)*z/2, z };
        this.schedule();
    }
    zoom(factor, point = null, prev = null) {
        if (this.grip || !this.area) return;
        this.select(null);
        const {cx,cy} = this.area;
        const p = point || { x:cx,y:cy }, before = prev || p;
        const old = this.camGoal || this.cam;
        const z = clamp(old.z*factor, .15, 7);
        const target = {
            x: p.x-cx-(before.x-cx-old.x)*z/old.z,
            y: p.y-cy-(before.y-cy-old.y)*z/old.z, z
        };
        if (prev || this.still.matches || this.visible.length>550) {
            this.cam = target;
            this.camGoal = null;
            this.moved();
        } else {
            this.camGoal = target;
            this.schedule();
        }
    }
    moved() {
        this.schedule();
        this.win.clearTimeout(this.settleTimer);
        this.settleTimer = this.win.setTimeout(() => {
            this.dirtyLabels = true;
            this.schedule();
        },80);
    }
    beginDrag(n) {
        for (const m of this.visible) m.pull = 0;
        n.pull = 1;
        // 让拖动影响沿层级边衰减，已固定的节点不参与位移。
        const seen = new Set([n]);
        let layer = [n];
        for (let depth=0; depth<3 && layer.length; depth++) {
            const next = [];
            const visit = (from,to,cross) => {
                if (!to || seen.has(to) || to.fixed || !to.show) return;
                seen.add(to);
                to.pull = from.pull * this.cfg.linkStrength * (cross ? .10 :
                    to===this.center ? .045 : to===from.parent ? .29 : .48);
                next.push(to);
            };
            for (const m of layer) {
                if (!this.local) {
                    for (const child of m.kids) visit(m,child,false);
                    visit(m,m.parent,false);
                }
                if (depth===0 && (this.cfg.relations || this.local)) {
                    for (const k of m.incoming) visit(m,k,!this.local);
                    for (const k of m.outgoing) visit(m,k,!this.local);
                }
            }
            layer = next;
        }
        n.ui.el.classList.add("is-held");
        this.grip = {n, x:n.x, y:n.y, baseX:n.gx, baseY:n.gy};
    }
    endDrag(commit) {
        if (!this.grip) return;
        const {n,x,y} = this.grip;
        this.grip = null;
        n.ui.el.classList.remove("is-held");
        if (commit) this.pin(n,x,y);
        this.solve();
    }
    cancelDrag() {
        this.endDrag(false);
        this.pointers.clear();
        this.start = this.pinch = null;
        this.dragging = false;
        this.canvas.classList.remove("kg-drag");
    }
    bindInput() {
        const c = this.canvas;
        c.addEventListener("wheel", e => {
            e.preventDefault();
            if (this.pointers.size) return;
            this.closeSearch();
            this.zoom(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), -280,280)*.00165), position(c,e));
        }, { passive:false });
        c.addEventListener("pointerdown", e => {
            if (e.button !== 0) return;
            c.focus({preventScroll:true});
            this.camGoal = null;
            this.closeSearch();
            this.clearHover();
            this.schedule();
            const p = position(c,e);
            this.pointers.set(e.pointerId,p);
            c.setPointerCapture(e.pointerId);
            if (this.pointers.size === 1) {
                const n = this.hit(p);
                this.start = { ...p, ox:this.cam.x, oy:this.cam.y, n, nx:n?.x, ny:n?.y };
                this.dragging = false;
            } else if (this.pointers.size === 2) {
                this.endDrag(true);
                this.dragging = true;
                this.pinch = pair(this.pointers);
                this.select(null);
            }
        });
        c.addEventListener("pointermove", e => {
            const p = position(c,e);
            if (!this.pointers.has(e.pointerId)) {
                if (!this.pointers.size && e.pointerType !== "touch") this.hoverAt(p);
                return;
            }
            this.pointers.set(e.pointerId,p);
            if (this.pointers.size >= 2 && this.pinch) {
                const now = pair(this.pointers);
                this.zoom(now.d/Math.max(1,this.pinch.d), now, this.pinch);
                this.pinch = now;
                return;
            }
            const start = this.start;
            if (!start) return;
            const dx = p.x - start.x, dy = p.y - start.y;
            if (!this.dragging && Math.hypot(dx,dy) > 4) {
                this.dragging = true;
                this.select(null);
                c.classList.add("kg-drag");
                if (start.n) this.beginDrag(start.n);
            }
            if (!this.dragging) return;
            if (start.n && this.grip) {
                this.grip.x = start.nx + dx/this.cam.z;
                this.grip.y = start.ny + dy/this.cam.z;
                this.schedule();
            } else {
                this.cam.x = start.ox + dx; this.cam.y = start.oy + dy;
                this.moved();
            }
        });
        const release = e => {
            if (!this.pointers.delete(e.pointerId)) return;
            if (this.pointers.size === 1) {
                this.start = { ...this.pointers.values().next().value, ox:this.cam.x, oy:this.cam.y, n:null };
                this.pinch = null;
            } else if (this.pointers.size === 0) {
                const clicked = !this.dragging && this.start && e.type === "pointerup";
                const n = this.start?.n;
                if (this.grip && e.type === "pointerup") {
                    const p = position(c,e);
                    this.grip.x = this.start.nx+(p.x-this.start.x)/this.cam.z;
                    this.grip.y = this.start.ny+(p.y-this.start.y)/this.cam.z;
                    this.endDrag(true);
                }
                this.cancelDrag();
                if (!clicked) return;
                if (!n) {
                    this.lastHit = null;
                    this.select(null);
                    this.showSettings(false);
                } else if (n.file && (e.ctrlKey || e.metaKey || (this.lastHit === n && e.timeStamp-this.lastTime < 360))) {
                    this.lastHit = null;
                    this.openNote(n);
                } else {
                    this.lastHit = n;
                    this.lastTime = e.timeStamp;
                    this.select(this.picked === n ? null : n);
                }
            }
        };
        for (const type of ["pointerup","pointercancel","lostpointercapture"]) c.addEventListener(type,release);
        c.addEventListener("pointerleave", () => this.hoverAt(null));
    }
    keyboard(e) {
        if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
        const key = e.key;
        if (key === "Escape") {
            if (!this.matches.hidden || e.target === this.query) this.closeSearch();
            else if (!this.panel.hidden) this.showSettings(false);
            else if (this.picked) this.select(null);
            else if (this.local) this.focus(null);
            else return;
            this.canvas.focus({preventScroll:true});
        } else if (e.target === this.query) {
            const buttons = this.matches.querySelectorAll("button");
            if (!buttons.length) return;
            if (key === "ArrowUp" || key === "ArrowDown") {
                buttons[this.resultIndex].classList.remove("is-selected");
                this.resultIndex = (this.resultIndex + (key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
                const b = buttons[this.resultIndex];
                b.classList.add("is-selected");
                b.scrollIntoView({block:"nearest"});
            } else if (key === "Enter") buttons[this.resultIndex].click();
            else return;
        } else if (e.target.tagName === "INPUT") return;
        else if (key === "/") this.query.focus();
        else if (key === "0") this.fit();
        else if (key === "=" || key === "+") this.zoom(1.22);
        else if (key === "-") this.zoom(1/1.22);
        else if (key.toLowerCase() === "f" && !this.full.hidden) this.fullscreen();
        else if (key === "Enter" && e.target === this.canvas && this.picked?.file) this.openNote(this.picked);
        else return;
        e.preventDefault();
        e.stopPropagation();
    }
    async fullscreen() {
        try {
            if (this.doc.fullscreenElement === this.root) await this.doc.exitFullscreen();
            else await this.root.requestFullscreen();
            this.canvas.focus({preventScroll:true});
        } catch {
            new Notice("当前窗口不支持全屏显示。");
        }
    }
    syncFull() {
        const on = this.doc.fullscreenElement === this.root;
        this.full.replaceChildren();
        icon(this.full, on ? "minimize-2" : "maximize-2");
        this.full.title = on ? "退出全屏 (F)" : "全屏 (F)";
        this.full.setAttribute("aria-label",this.full.title);
    }
}

class KnowledgeGalaxyPlugin extends Plugin {
    async onload() {
        const data = await this.loadData();
        this.settings = readConfig(data);
        this.pins = new Map();
        for (const item of Array.isArray(data?.positions) ? data.positions : []) {
            if (!Array.isArray(item)) continue;
            const [scope,id,x,y] = item;
            if (typeof scope !== "string" || typeof id !== "string" || !Number.isFinite(x) || !Number.isFinite(y)) continue;
            if (!this.pins.has(scope)) this.pins.set(scope,new Map());
            this.pins.get(scope).set(id,[x,y]);
        }
        this.configured = !!data;
        this.registerView(VIEW, leaf => new GalaxyView(leaf,this));
        this.addRibbonIcon("orbit", "打开星系图谱", () => this.activate());
        this.addCommand({ id:"open", name:"打开星系图谱", callback: () => this.activate() });
        this.addCommand({
            id:"local", name:"查看当前笔记的关联图谱",
            checkCallback: checking => {
                const file = this.app.workspace.getActiveFile();
                if (file?.extension !== "md") return false;
                if (!checking) this.activate(file.path);
                return true;
            }
        });
        this.addCommand({
            id:"refresh", name:"刷新星系图谱",
            callback: async () => { const view = await this.activate(undefined, true); view?.refresh(true); }
        });
        this.registerEvent(this.app.workspace.on("file-menu", (menu,file) => {
            if (file instanceof TFile && file.extension === "md") {
                menu.addItem(item => item.setTitle("查看关联图谱").setIcon("orbit").onClick(() => this.activate(file.path)));
            }
        }));
    }
    async activate(path, keep = false) {
        const ws = this.app.workspace;
        let leaf = ws.getLeavesOfType(VIEW)[0];
        if (!leaf) {
            leaf = ws.getLeaf("tab");
            await leaf.setViewState({ type:VIEW, active:true });
        }
        await ws.revealLeaf(leaf);
        const view = leaf.view;
        if (!(view instanceof GalaxyView)) return;
        view.resize();
        if (path) {
            if (!view.graph.map.has(path)) view.refresh();
            const n = view.graph.map.get(path);
            if (n) view.focus(n);
            else new Notice("笔记索引尚未就绪，请稍后重试。");
        } else if (!keep && view.local) view.focus(null);
        view.canvas.focus({preventScroll:true});
        return view;
    }
    savePreferences() {
        const positions = [];
        for (const [scope,pins] of this.pins) for (const [id,point] of pins) {
            positions.push([scope,id,point[0],point[1]]);
        }
        return this.saveData({...this.settings,positions});
    }
    persist(cfg) {
        this.settings = { ...cfg };
        this.configured = true;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => { this.timer = null; this.savePreferences(); }, 180);
    }
    onunload() {
        if (this.timer) { clearTimeout(this.timer); this.savePreferences(); }
    }
}
module.exports = KnowledgeGalaxyPlugin;
