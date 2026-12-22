(() => {
  const form = document.querySelector('#river-resin-calculator');
  if (!form) return;

  const output = form.querySelector('output');
  const review = form.querySelector('[data-review]');
  const link = review.querySelector('a');
  const base = link.href;
  const unit = form.elements.namedItem('unit');
  const inputs = ['length', 'width', 'depth'].map(key => form.elements.namedItem(key));
  const format = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 5 });
  let lastUnit = unit.value;

  function reset() {
    output.textContent = '';
    review.hidden = true;
    link.href = base;
  }
  form.addEventListener('input', reset);
  unit.addEventListener('change', () => {
    if (unit.value === lastUnit) return;
    reset();
    for (const input of inputs) {
      if (!Number.isFinite(input.valueAsNumber)) continue;
      const value = unit.value === 'in' ? input.valueAsNumber / 2.54 : input.valueAsNumber * 2.54;
      input.value = Number(value.toPrecision(12));
    }
    lastUnit = unit.value;
    form.querySelectorAll('[data-unit]').forEach(label => { label.textContent = unit.value; });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    reset();
    const dims = inputs.map(input => input.valueAsNumber);
    const volume = dims[0] * dims[1] * dims[2];
    const gallons = unit.value === 'in' ? volume / 231 : volume / 3785.411784;
    const liters = gallons * 3.785411784;
    if (!dims.every(n => n > 0) || !Number.isFinite(liters) || liters <= 0) {
      output.textContent = 'Enter three positive measurements.';
      return;
    }
    const estimate = format.format(liters) + ' L (' + format.format(gallons) + ' US gal)';
    const comparison = gallons > 3 + 1e-10
      ? 'This exceeds one nominal 3 US gal kit.'
      : 'This fits within 3 US gal before any reserve.';
    output.textContent = 'Estimated mixed resin: ' + estimate + '. ' + comparison +
      ' Confirm mixed yield and allow for losses and test pours. The wholesale minimum is 50 sets.';
    const url = new URL(base);
    url.searchParams.set('size', '3 gal kit. Channel L × avg W × avg D: ' +
      dims.map(n => format.format(n)).join(' × ') + ' ' + unit.value + '. Estimate: ' + estimate);
    link.href = url.href;
    review.hidden = false;
  });
  form.hidden = false;
})();
