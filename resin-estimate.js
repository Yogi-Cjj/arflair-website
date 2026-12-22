document.querySelectorAll('.estimate-fields').forEach(panel => {
  const [first, second] = panel.querySelectorAll('input');
  const output = panel.querySelector('output');
  const coat = panel.dataset.mode === 'coat';
  const format = new Intl.NumberFormat('en-US', {maximumFractionDigits: 3});
  let recorded = false;
  function update(event) {
    const a = first.valueAsNumber;
    const b = second.valueAsNumber;
    // One square foot is 0.09290304 square meters. One mm over one m² uses one liter.
    const ml = coat ? a * b * 92.90304 : a * b;
    if (!first.validity.valid || !second.validity.valid || !Number.isFinite(ml) ||
        ml < 0.001 || ml > Number.MAX_SAFE_INTEGER || (!coat && !Number.isInteger(b))) {
      output.textContent = coat ? 'Enter positive values for thickness and area.' :
        'Enter a positive volume and a whole number of pieces.';
      return;
    }
    if (event && !recorded) {
      recorded = true;
      document.dispatchEvent(new CustomEvent('resin-estimated', {detail: panel.dataset.mode}));
    }
    const total = ml >= 1000 ? format.format(ml / 1000) + ' L' : format.format(ml) + ' mL';
    output.textContent = 'Mixed epoxy before losses: ' + total +
      (coat && ml >= 10 ? ' (about ' + format.format(ml / 3785.411784) + ' US gal).' : '.');
    if (!coat && panel.dataset.equalParts === 'true') {
      const half = ml / 2;
      const part = half.toLocaleString('en-US', {maximumSignificantDigits: 7});
      output.textContent += ' For a 1:1 kit by volume, use ' + part + ' mL of Part A and ' + part + ' mL of Part B across all pours.';
    }
  }
  panel.addEventListener('input', update);
  update();
  panel.hidden = false;
});
