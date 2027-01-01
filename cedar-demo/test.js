const assert = require('node:assert/strict');
const { calculateShipping } = require('./app.js');
for (const [subtotal, shipping] of [[0, 600], [3600, 600], [4799, 600], [4800, 0], [4801, 0], [6000, 0]]) {
  assert.equal(calculateShipping(subtotal), shipping);
}
assert.throws(() => calculateShipping(-1), RangeError);
assert.throws(() => calculateShipping(NaN), RangeError);
console.log('Shipping checks passed: below, at, and above threshold; invalid inputs rejected.');
