(() => {
  const panel = document.getElementById('paste-plan');
  const weight = panel.querySelector('input');
  const batches = panel.querySelector('#paste-batches');
  const other = panel.querySelector('#paste-other');
  const rate = panel.querySelector('select');
  const result = panel.querySelector('output');
  const link = panel.querySelector('a');
  const base = link.href;
  function update() {
    const grams = weight.valueAsNumber;
    if (!weight.validity.valid || !Number.isFinite(grams)) {
      result.textContent = 'Enter a whole resin weight between 1 and 1,000,000 g.';
      link.hidden = true;
      link.removeAttribute('href');
      return;
    }
    if (!batches.validity.valid || !Number.isInteger(batches.valueAsNumber)) {
      result.textContent = 'Enter 1 to 999 whole batches in the same shade.';
      link.hidden = true;
      link.removeAttribute('href');
      return;
    }
    if (!other.validity.valid || !Number.isInteger(other.valueAsNumber)) {
      result.textContent = 'Enter 0 to 999 whole batches for the second shade.';
      link.hidden = true;
      link.removeAttribute('href');
      return;
    }
    const perBatch = grams * Number(rate.value);
    const hundredths = perBatch * batches.valueAsNumber;
    const second = perBatch * other.valueAsNumber;
    const sets = Math.ceil(Math.max(hundredths, second) / 5000);
    result.textContent = (perBatch / 100).toLocaleString('en-US') + ' g per batch. First shade: ' + (hundredths / 100).toLocaleString('en-US') + ' g.' +
      (second ? ' Second shade: ' + (second / 100).toLocaleString('en-US') + ' g.' : '') + ' You need ' +
      sets.toLocaleString('en-US') + (sets === 1 ? ' set' : ' sets') + ' if buying the full assortment.';
    const subtotal = (sets * 1789 / 100).toLocaleString('en-US', {style:'currency', currency:'USD'});
    result.textContent += ' Estimated subtotal at the listed price: ' + subtotal + ' USD before freight, taxes or discounts.';
    const quote = new URL(base);
    quote.searchParams.set('quantity', sets);
    if (second) quote.searchParams.set('size', '8 × 50 g. First shade ' + hundredths / 100 + ' g, second shade ' + second / 100 + ' g. Please confirm colors');
    link.href = quote.href;
    link.hidden = false;
  }
  panel.addEventListener('input', update);
  update();
})();
