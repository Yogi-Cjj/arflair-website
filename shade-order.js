(() => {
  const form = document.getElementById('shade-order');
  const {interest, size, quantity} = form.elements;
  const demand = form.querySelector('input[type=number]');
  const unit = document.getElementById('shade-unit');
  const factors = {g:1, oz:28.349523125, lb:453.59237};
  const grams = () => Number((demand.valueAsNumber * factors[unit.value]).toFixed(9));
  const requested = () => demand.valueAsNumber + ' ' + unit.value;
  const result = form.querySelector('output');
  const money = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'});
  function update() {
    const pack = interest.selectedOptions[0].dataset;
    demand.min = unit.value === 'g' ? '0.1' : unit.value === 'oz' ? '0.01' : '0.001';
    demand.max = String(Math.floor(99999 / factors[unit.value] * 1000) / 1000);
    const valid = demand.validity.valid && Number.isFinite(demand.valueAsNumber);
    form.querySelectorAll('button[type=submit]').forEach(button => button.disabled = !valid);
    if (!valid) {
      size.value = quantity.value = '';
      result.textContent = 'Enter ' + demand.min + ' to ' + demand.max + ' ' + unit.value + '.';
      return;
    }
    const sets = Math.ceil(grams() / Number(pack.grams));
    quantity.value = sets;
    size.value = pack.label + ' per set. Need ' + requested() + ' of one shade. Confirm shade code.';
    result.textContent = (unit.value === 'g' ? '' : requested() + ' ≈ ' + grams().toLocaleString('en-US',{maximumFractionDigits:3}) + ' g. ') + 'Single-color price and minimum order on request. Mixed set comparison: ' + sets.toLocaleString('en-US') + (sets === 1 ? ' set supplies' : ' sets supply') +
      ' ' + (sets * pack.grams).toLocaleString('en-US') + ' g of that shade. Full assortment subtotal ' +
      money.format(sets * Number(pack.cents) / 100) + ' before shipping, taxes or discounts.';
  }
  form.addEventListener('formdata', event => {
    const data = event.formData;
    if (data.get('single_shade') !== 'yes') return;
    data.delete('quantity');
    data.delete('size');
    data.set('shade_grams', Number(grams().toFixed(5)));
    data.set('shade_reference', interest.selectedOptions[0].dataset.label + (unit.value === 'g' ? '' : '. Target: ' + requested()));
  });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
})();
