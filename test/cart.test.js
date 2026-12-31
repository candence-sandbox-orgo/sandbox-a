const test = require('node:test');
const assert = require('node:assert');
const { total } = require('../src/cart');
test('total sums price times qty', () => {
  assert.strictEqual(total([{ price: 2, qty: 3 }, { price: 1, qty: 1 }]), 7);
});
test('discount is subtracted and never goes below zero', () => {
  assert.strictEqual(total([{ price: 2, qty: 3 }], 1), 5);
  assert.strictEqual(total([{ price: 1, qty: 1 }], 5), 0);
});
