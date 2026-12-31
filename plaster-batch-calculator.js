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
  const bestOrder = results.querySelector('[data-best-order]');

  const printButton = form.querySelector('#print-plaster-plan');
  if (printButton) printButton.addEventListener('click', () => {
    if (results.hidden || !form.reportValidity()) return;
    const sheet = document.createElement('div');
    sheet.id = 'batch-printout';
    const add = (tag, text) => {
      const node = document.createElement(tag);
      node.textContent = text;
      sheet.append(node);
    };
    const value = key => form.elements.namedItem(key).value;
    add('small', 'ArFlair   /   WORKSHOP PLANNING     ·     ' + new Date().toLocaleDateString('en-US'));
    add('h1', 'Plaster casting batch sheet');
    add('p', 'Workshop ________________________     Mold ______________________');
    add('h2', 'Trial and target');
    add('p', value('powder') + ' g ' + (value('basis') === 'combined' ? 'powder and water combined' : 'dry powder') +
      ' yielded ' + value('yield') + ' usable pieces. Target for this run is ' + value('target') + ' pieces.');
    add('p', output.textContent);
    add('small', 'ArFlair plaster uses 3 parts dry powder to 1 part water by weight. These totals assume the same yield as your trial. Divide the run into pours according to the product instructions.');
    add('h2', 'Kit options in USD');
    const withoutLinks = node => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('a').forEach(link => link.remove());
      return copy.textContent.trim();
    };
    add('p', withoutLinks(bestOrder));
    for (const item of list.children) add('p', withoutLinks(item));
    add('small', 'Estimates include leftover powder in the purchase cost. Freight, tax, discounts, labor and finishing materials are excluded. Confirm pricing before ordering.');
    add('h2', 'Actual results');
    add('p', 'Dry powder ______ g     Water ______ g     Usable pieces ______     Rejects ______');
    add('p', 'Finish and notes __________________________________________________');
    add('small', 'Source   ' + document.querySelector('link[rel=canonical]').href + '#plaster-batch-weight');
    document.body.append(sheet);
    document.body.classList.add('print-batch');
    document.dispatchEvent(new Event('plaster-print-request'));
    try { window.print(); } finally {
      document.body.classList.remove('print-batch');
      sheet.remove();
    }
  });

  function lowestOrder(kgNeeded) {
    // Replacing baseWeight copies of any other size with the same weight
    // in the cheapest per-kg size never raises cost. Only test remainders.
    const byCost = kits.map(([kg], i) => ({kg, i, cents: prices[i]}))
      .sort((a, b) => a.cents * b.kg - b.cents * a.kg);
    const [base, x, y] = byCost;
    let best;
    for (let a = 0; a < base.kg; a++) {
      for (let b = 0; b < base.kg; b++) {
        const otherKg = a * x.kg + b * y.kg;
        const c = Math.max(0, Math.ceil((kgNeeded - otherKg) / base.kg));
        const cents = a * x.cents + b * y.cents + c * base.cents;
        const kg = otherKg + c * base.kg;
        if (!best || cents < best.cents || (cents === best.cents && kg < best.kg)) {
          const counts = [];
          counts[base.i] = c;
          counts[x.i] = a;
          counts[y.i] = b;
          best = {kg, cents, counts};
        }
      }
    }
    return best;
  }

  function clearKits() {
    bestOrder.replaceChildren();
    results.hidden = true;
    list.replaceChildren();
  }
  form.addEventListener('input', () => {
    clearKits();
    output.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const trialWeight = form.elements.namedItem('powder').valueAsNumber;
    const combined = form.elements.namedItem('basis').value === 'combined';
    const trialPowder = combined ? trialWeight * 0.75 : trialWeight;
    const usablePieces = form.elements.namedItem('yield').valueAsNumber;
    const targetPieces = form.elements.namedItem('target').valueAsNumber;
    const powderPerPiece = trialPowder / usablePieces;
    clearKits();
    const powder = trialPowder * targetPieces / usablePieces;
    if (!Number.isFinite(powder) || powder <= 0) {
      output.textContent = 'Enter a powder weight and piece counts that can be calculated.';
      return;
    }
    output.textContent = (combined ? 'Trial dry powder: ' + weight(trialPowder) + '. ' : '') + 'Estimated batch: ' + weight(powder) + ' dry powder and ' + weight(powder / 3)
      + ' water. Powder per usable piece: ' + weight(powderPerPiece) + '.';
    const kgNeeded = Math.ceil(powder / 1000 - Number.EPSILON * (powder / 1000));
    if (kgNeeded > 999999999) {
      output.textContent = 'Please use a smaller production run.';
      return;
    }
    const best = lowestOrder(kgNeeded);
    const sizes = kits.map(([kg], i) => best.counts[i] ? best.counts[i] + ' × ' + kg + ' kg' : '').filter(Boolean);
    const pack = sizes.join(' + ');
    const single = best.counts.findIndex(n => n > 0);
    const total = best.counts.reduce((a, b) => a + b, 0);
    const mixed = sizes.length > 1;
    const bestLink = document.createElement('a');
    bestLink.href = '/quote.html?' + new URLSearchParams({
      interest: mixed ? 'Plaster Casting Powder Wholesale' : kits[single][1],
      size: mixed ? pack : kits[single][0] + 'kg kit',
      quantity: String(total), quote_source: 'plaster_calculator'
    }) + '#quote-form-title';
    bestLink.textContent = mixed ? 'Check mixed kit pricing' : 'Request this quote';
    bestOrder.textContent = 'Lowest listed subtotal: ' + pack + ' for ' + usd.format(best.cents / 100)
      + ' (' + usd.format(best.cents / 100 / targetPieces) + ' per piece). Estimated surplus: '
      + weight(Math.max(0, best.kg * 1000 - powder)) + '. ';
    bestOrder.append(bestLink);
    for (const [index, [kg, name]] of kits.entries()) {
      const pack = kg * 1000;
      const count = Math.ceil(kgNeeded / kg);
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
