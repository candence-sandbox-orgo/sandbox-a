// Disposable test repo for Cadence staging checks.
function total(items, discount = 0) {
  const sum = items.reduce((s, it) => s + it.price * it.qty, 0);
  return Math.max(0, sum - discount);
}
module.exports = { total };

// discount must be a non-negative number
