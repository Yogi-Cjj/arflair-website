(() => {
  const panel = document.getElementById('oem-counts');
  const format = panel.querySelector('select');
  const count = panel.querySelector('input');
  const result = panel.querySelector('output');
  const actions = panel.querySelector('[data-actions]');
  const number = n => n.toLocaleString('en-US');
  const plural = (n, unit) => number(n) + ' ' + unit + (n === 1 ? '' : 's');

  function update() {
    const n = count.valueAsNumber;
    actions.hidden = !count.validity.valid || !Number.isSafeInteger(n);
    if (actions.hidden) {
      result.textContent = 'Enter a whole number from 1 to 999,999.';
      actions.querySelectorAll('a').forEach(a => a.removeAttribute('href'));
      return;
    }
    const option = format.selectedOptions[0];
    const pack = option.dataset.pack;
    let summary;
    if (format.value === 'epoxy') {
      summary = number(n) + ' Part A + ' + number(n) + ' Part B labels, ' + number(n * 2) + ' bottles, ' + plural(n, 'carton');
    } else if (format.value.startsWith('uv')) {
      const units = n * (format.value === 'uv-pair' ? 2 : 1);
      summary = plural(units, units === n ? 'jug' : 'bottle') + ', ' + plural(units, 'label') + ', ' + plural(n, 'carton');
    } else {
      summary = number(n) + (n === 1 ? ' pouch, ' : ' pouches, ') + plural(n, 'label');
    }
    result.textContent = summary + '.';
    const params = new URLSearchParams({
      project: 'private-label', interest: option.dataset.interest,
      quantity: String(n), size: pack + '. Estimate: ' + summary, quote_source: 'brand_resin'
    });
    actions.querySelectorAll('a').forEach(a => {
      if (a.hasAttribute('data-sample')) params.set('inquiry', 'sample');
      else params.delete('inquiry');
      a.href = 'quote.html?' + params + '#quote-form-title';
    });
  }
  const pack = new URLSearchParams(location.search).get('pack');
  if (pack === 'Blue' || pack === 'Teal') format.value = pack;
  panel.addEventListener('input', update);
  panel.hidden = false;
  update();
})();
