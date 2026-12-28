(() => {
  const form = document.getElementById('shade-order');
  const {interest, size, quantity} = form.elements;
  const demand = form.querySelector('input[type=number]');
  const result = form.querySelector('output');
  const money = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'});
  function update() {
    const pack = interest.selectedOptions[0].dataset;
    const valid = demand.validity.valid && Number.isFinite(demand.valueAsNumber);
    form.querySelectorAll('button[type=submit]').forEach(button => button.disabled = !valid);
    if (!valid) {
      size.value = quantity.value = '';
      result.textContent = 'Enter 0.1 to 99,999 g in steps of 0.1 g.';
      return;
    }
    const sets = Math.ceil(Math.round(demand.valueAsNumber * 10) / (10 * Number(pack.grams)));
    quantity.value = sets;
    size.value = pack.label + ' per set. Need ' + demand.valueAsNumber + ' g of one shade. Confirm shade code.';
    result.textContent = sets.toLocaleString('en-US') + (sets === 1 ? ' set supplies' : ' sets supply') +
      ' ' + (sets * pack.grams).toLocaleString('en-US') + ' g of that shade. Estimated goods subtotal ' +
      money.format(sets * Number(pack.cents) / 100) + ' before shipping, taxes or discounts.';
  }
  form.addEventListener('formdata', event => {
    const data = event.formData;
    if (data.get('single_shade') !== 'yes') return;
    data.delete('quantity');
    data.delete('size');
    data.set('shade_grams', demand.valueAsNumber);
    data.set('shade_reference', interest.selectedOptions[0].dataset.label);
  });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
})();
