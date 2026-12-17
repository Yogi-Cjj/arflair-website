(() => {
  const form = document.querySelector('#plaster-batch-calculator');
  if (!form) return;

  const output = form.querySelector('output');
  const format = new Intl.NumberFormat('en', { maximumSignificantDigits: 5 });
  const weight = grams => grams >= 1000 ? format.format(grams / 1000) + ' kg' : format.format(grams) + ' g';

  const kits = [[1,"1 kg Plaster Craft Starter Kit"],[3,"3 kg Plaster Decor Casting Kit"],[5,"5 kg Plaster Studio Casting Kit"]];
  const prices = form.dataset.prices.split(',').map(Number);
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const results = form.querySelector('#plaster-kit-results');
  const list = results.querySelector('ul');
  function clearKits() {
    results.hidden = true;
    list.replaceChildren();
  }
  form.addEventListener('input', () => {
    clearKits();
    output.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const trialPowder = form.elements.namedItem('powder').valueAsNumber;
    const usablePieces = form.elements.namedItem('yield').valueAsNumber;
    const targetPieces = form.elements.namedItem('target').valueAsNumber;
    const powderPerPiece = trialPowder / usablePieces;
    clearKits();
    const powder = trialPowder * targetPieces / usablePieces;
    if (!Number.isFinite(powder) || powder <= 0) {
      output.textContent = 'Enter a powder weight and piece counts that can be calculated.';
      return;
    }
    output.textContent = 'Estimated batch: ' + weight(powder) + ' dry powder and ' + weight(powder / 3)
      + ' water. Powder per usable piece: ' + weight(powderPerPiece) + '.';
    for (const [index, [kg, name]] of kits.entries()) {
      const pack = kg * 1000;
      const count = Math.max(1, Math.ceil(powder / pack - Number.EPSILON * (powder / pack)));
      const left = Math.max(0, count * pack - powder);
      const item = document.createElement('li');
      item.textContent = name + ' - ' + count + (count === 1 ? ' kit' : ' kits') +
        ', about ' + weight(left) + ' dry powder left. ';
      if (count <= 999999999) {
        const subtotal = count * prices[index] / 100;
        item.textContent += usd.format(subtotal) + ' total (' + usd.format(subtotal / targetPieces) + ' per piece). ';
        const link = document.createElement('a');
        const params = new URLSearchParams({
          interest: name, size: kg + 'kg kit', quantity: String(count), quote_source: 'plaster_calculator'
        });
        link.href = '../quote.html?' + params + '#quote-form-title';
        link.textContent = 'Request a quote for ' + count + ' x ' + kg + ' kg';
        item.append(link);
      }
      list.append(item);
    }
    results.hidden = false;
    document.dispatchEvent(new Event('plaster-batch-calculated'));
  });

  form.hidden = false;
})();
