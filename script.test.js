const assert = require('node:assert/strict');
const { evaluateExpression } = require('./script.js');

assert.equal(evaluateExpression('2+3*4'), 14);
assert.equal(evaluateExpression('(2+3)*4'), 20);
assert.equal(evaluateExpression('-5/2'), -2.5);
assert.equal(evaluateExpression('1.5+2.5'), 4);
assert.throws(() => evaluateExpression(''), /Empty/);
assert.throws(() => evaluateExpression('1/0'), /Division/);
assert.throws(() => evaluateExpression('0/0'), /Division/);
assert.throws(() => evaluateExpression('alert(1)'), /Invalid/);
assert.throws(() => evaluateExpression('2+'), /Invalid/);
console.log('calculator tests passed');
