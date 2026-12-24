// 从入口和没有入边的文件开始分层。无入口的环从字典序最小的文件开始。
function layout({nodes: items, edges}) {
  const nodes = new Map();
  const children = new Map(items.map(item => [item.id, []]));
  const incoming = new Set();
  for (const {source, target} of edges) {
    children.get(source).push(target);
    incoming.add(target);
  }
  const queue = items.filter(n => /^main\.(c|cpp)$/.test(n.label) || !incoming.has(n.id));
  const depth = new Map(queue.map(n => [n.id, 0]));
  const byId = new Map(items.map(n => [n.id, n]));
  let row = 0;
  while (depth.size < items.length || queue.length) {
    if (!queue.length) {
      const next = items.find(n => !depth.has(n.id));
      depth.set(next.id, ++row);
      queue.push(next);
    }
    const current = queue.shift();
    const level = depth.get(current.id);
    row = Math.max(row, level);
    for (const target of children.get(current.id)) {
      if (!depth.has(target)) {
        depth.set(target, level + 1);
        queue.push(byId.get(target));
      }
    }
  }
  const rows = [];
  for (const item of items) {
    (rows[depth.get(item.id)] ??= []).push(item);
  }
  let y = 42;
  for (const group of rows) {
    for (let i = 0; i < group.length; i += 3) {
      const slice = group.slice(i, i + 3);
      slice.forEach((item, index) => nodes.set(item.id, {
        ...item, x:205+(index-(slice.length-1)/2)*140, y,
        root:/^main\.(c|cpp)$/.test(item.label),
        fill:/\.h(pp)?$/.test(item.id) ? '#284940' : undefined
      }));
      y += 96;
    }
  }
  return {nodes, edges, height: Math.max(100, y - 50)};
}
if (typeof module !== 'undefined') module.exports = {layout};
