const test = require('node:test');
const assert = require('node:assert/strict');
const { headings, ranges, hiddenMarkers } = require('./extension');
const { model } = require('./graph');
const { layout } = require('./layout');

test('automatic numbering follows hierarchy, edits and file boundaries', () => {
  const flatten = nodes => nodes.flatMap(n => [n.number, ...flatten(n.children)]);
  const lines = ['// # A', '// ## B', '// ### C', '// #### D', '// ## E', '// # F', '// ### G'];
  assert.deepEqual(flatten(headings(lines)), ['1','1.1','1.1.1','1.1.1.1','1.2','2','2.1']);
  lines.splice(1, 0, '// ## New');
  assert.equal(headings(lines)[0].children[1].number, '1.2');
  lines.splice(1, 1);
  assert.equal(headings(lines)[0].children[0].number, '1.1');
  assert.equal(headings(['// ## Another file'])[0].number, '1');
  assert.equal(headings(Array(12).fill('// # Duplicate'))[11].number, '12');
});

test('Markdown markers are visible on edited and selected lines', () => {
  const markers = [0, 1, 4, 6].map(line => ({start:{line}}));
  assert.deepEqual(hiddenMarkers(markers, []), markers);
  const selections = [{start:{line:1},end:{line:4}}, {start:{line:6},end:{line:6}}];
  assert.deepEqual(hiddenMarkers(markers, selections), [markers[0]]);
});

test('README sample has four heading levels and folds lines 6–10', () => {
  const readme = require('node:fs').readFileSync(__dirname + '/README.md', 'utf8');
  const lines = readme.split('```c\n')[1].split('\n```')[0].split('\n');
  assert.deepEqual(ranges(lines).map(r => r.start), [0,1,4,6]);
  assert.equal(ranges(lines)[2].end, 9);
  assert.equal(headings(lines)[0].children[0].children[0].children[0].level, 4);
});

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
