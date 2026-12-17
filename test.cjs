const assert = require('node:assert/strict');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');

function run(args, input = '') {
  const p = spawnSync(process.execPath, args, { input, encoding: 'utf8' });
  assert.equal(p.status, 0, p.stderr);
  assert.equal(p.stderr, '');
  return p.stdout;
}

const dir = fs.mkdtempSync('./entry-');
const file = dir + '/entry.txt';
function generate() {
  assert.equal(run(['main.ts', dir]), '');
  const source = fs.readFileSync(file, 'utf8');
  fs.unlinkSync(file);
  return source;
}

try {
  const source = generate();
  assert.equal(generate(), source);
  assert.ok(source.trim() && source.length <= 1000);
  function check(input, expected) {
    assert.equal(run(['-e', source], input), JSON.stringify(expected));
  }
  check(' [ ]\n', []);
  const first = JSON.parse('{"id":2,"__proto__":false,"nested":[null,{"text":"\u2603"}]}');
  const low = { id: Number.MIN_SAFE_INTEGER };
  const high = { id: Number.MAX_SAFE_INTEGER };
  const expected = [low, {id:-10}, {id:-2}, {id:0}, first, {id:10}, high];
  check(JSON.stringify([high, first, ...expected, {id:2, changed:true}], null, 2), expected);
  check('[{"id":-0,"x":1},{"id":0}]', [{id:0,x:1}]);
  const rows = Array.from({length: 50000}, (_, i) => ({id:i%997, i}));
  check(JSON.stringify(rows), rows.slice(0, 997));
  console.log('Passed deterministic generation and 4 cases,', source.length, 'characters');
} finally {
  fs.rmSync(file, {force:true});
  fs.rmdirSync(dir);
}
