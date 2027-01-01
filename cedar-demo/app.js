function calculateShipping(subtotalCents) {
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    throw new RangeError('Subtotal must be nonnegative integer cents.');
  }
  return subtotalCents >= 4800 ? 0 : 600;
}

if (typeof module !== 'undefined') module.exports = { calculateShipping };

if (typeof document !== 'undefined') {
  const input = document.getElementById('subtotal');
  const error = document.getElementById('error');
  const estimate = document.getElementById('estimate');
  const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

  function update() {
    const valid = input.value !== '' && input.validity.valid;
    input.setAttribute('aria-invalid', String(!valid));
    error.hidden = valid;
    estimate.hidden = !valid;
    if (!valid) {
      error.textContent = 'Enter an amount from $0 to $999,999.99, using up to two decimal places.';
      return;
    }
    const subtotal = Math.round(input.valueAsNumber * 100);
    const shipping = calculateShipping(subtotal);
    document.getElementById('subtotal-value').textContent = money(subtotal);
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : money(shipping);
    document.getElementById('total').textContent = money(subtotal + shipping);
    document.getElementById('message').textContent = shipping === 0
      ? 'Your coffee ships free. Enjoy your next cup!'
      : `Add ${money(4800 - subtotal)} more for free shipping.`;
  }
  input.addEventListener('input', update);
  update();
}
