const test = require('node:test');
const assert = require('node:assert/strict');
const { headings, ranges, hiddenMarkers } = require('./extension');
const { model } = require('./graph');
const { layout } = require('./layout');
const style = require('./style');

test('mixed chapter styles, separators and skipped levels', () => {
  const p = style.base();
  Object.assign(p.levels[0], {format:'chinese',prefix:'第',suffix:'章'});
  p.levels[1].format='padded';
  p.levels[2].format='upper';
  p.levels[3].format='roman';
  p.separator='-';
  const lines=['// # A','// ## B','// ### C','// #### D','// ## E'];
  const flatten = ns => ns.flatMap(n=>[n.number,...flatten(n.children)]);
  const numbers=()=>flatten(headings(lines, null, p));
  assert.deepEqual(numbers(), ['','01','','','02']);
  p.mode='flat';
  assert.deepEqual(numbers(), ['','01','','','02']);
  p.mode='local';
  p.start=2;
  assert.deepEqual(numbers(), ['','02','','','03']);
  p.numberHeadings=false;
  assert.deepEqual(numbers(), ['', '', '', '', '']);
});

test('format boundaries and style validation',()=>{
  const p=style.base();
  for (const [format, n, text] of [['lower',27,'aa'],['roman',49,'XLIX'],['chinese',10,'十'],
      ['chinese',1010,'一千零一十'],['chinese',10001,'10001'],['padded',3,'03']]) {
    p.levels[0].format=format;
    assert.equal(style.ordinal(p,1,n-1,0).number,text);
  }
  const safe=style.normalize({mode:'invalid',levels:[{size:999,color:'bad',font:'A; B'}]});
  assert.deepEqual(safe,style.base());
  assert.equal(style.normalize({levels:[{font:'微软雅黑',size:23}]}).levels[0].font,'微软雅黑');
});

test('automatic numbering follows hierarchy, edits and file boundaries', () => {
  const flatten = nodes => nodes.flatMap(n => [n.number, ...flatten(n.children)]);
  const lines = ['// # A', '// ## B', '// ### C', '// #### D', '// ## E', '// # F', '// ### G'];
  assert.deepEqual(flatten(headings(lines)), ['1','1.1','','','1.2','2','']);
  lines.splice(1, 0, '// ## New');
  assert.equal(headings(lines)[0].children[1].number, '1.2');
  lines.splice(1, 1);
  assert.equal(headings(lines)[0].children[0].number, '1.1');
  assert.equal(headings(['// ## Another file'])[0].number, '');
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

test('only siblings count, singleton levels pass the nearest numbered parent through', () => {
  const lines = ['// # A','// ## B','// ### C','// ### D','// # E'];
  const first = headings(lines)[0];
  assert.equal(first.children[0].number,'');
  assert.deepEqual(first.children[0].children.map(n=>n.number),['1.1','1.2']);
  lines.splice(4,0,'// ## Another');
  assert.equal(headings(lines)[0].children[0].number,'1.1');
  lines.splice(4,1);
  assert.equal(headings(lines)[0].children[0].number,'');
});
