// Disposable test repo for Cadence staging checks.
function total(items) {
  return items.reduce((sum, it) => sum + it.price * it.qty, 0);
}
module.exports = { total };
