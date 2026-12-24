const test = require('node:test');
const assert = require('node:assert/strict');
const { headings, ranges } = require('./extension');
const { model } = require('./graph');
const { layout } = require('./layout');

test('nested headings and block boundaries', () => {
  const lines = ['// # Main', '// ## Setup', 'void f() {', '  // ### GPIO',
    '  // #### Input', '  init();', '}', '// # Loop', 'run();'];
  const tree = headings(lines);
  assert.equal(tree[0].children[0].children[0].children[0].label, 'Input');
  assert.deepEqual(ranges(lines).map(x => x.end), [6, 6, 5, 5, 8]);
});

test('include resolution, merged headers and ignored comments', () => {
  const files = new Map([
    ['src/main.cpp', '#include "io/key.h"\n#include <types.hpp>\n// #include "x.h"'],
    ['src/io/key.c', '#include "key.h"\n#include "../port.h"'],
    ['src/io/key.h', ''], ['src/port.h', ''], ['include/types.hpp', ''], ['x.h', '']
  ]);
  const graph = model(files);
  assert.equal(graph.nodes.length, 5);
  assert.deepEqual(graph.edges.map(e => e.target), ['src/io/key.c','include/types.hpp','src/port.h']);
  assert.equal(layout(graph).nodes.size, 5);
});

test('cycles, disconnected files and empty projects', () => {
  const graph = model(new Map([['a.h','#include "b.h"'], ['b.h','#include "a.h"'], ['x.c','']]));
  const { nodes } = layout(graph);
  assert.equal(nodes.size, 3);
  assert.equal(new Set([...nodes.values()].map(n => [n.x,n.y].join())).size,3);
  assert.equal(layout(model(new Map())).nodes.size, 0);
});
