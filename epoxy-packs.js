(() => {
  const form = document.querySelector('[data-order-planner] form');
  const {interest, quantity, size} = form.elements;
  const choice = document.querySelector('#fill-choice');
  const fill = document.querySelector('#fill-preference');
  const summary = document.querySelector('#pack-summary');
  const subtotal = form.querySelector('output');
  const prices = new Map();
  for (const card of document.querySelectorAll('article.product')) {
    const path = card.querySelector('h3 a')?.getAttribute('href');
    const price = card.querySelector('.product-card-price strong')?.textContent.trim();
    if (path && /^\$\d+\.\d{2}$/.test(price)) prices.set(path, Number(price.slice(1).replace('.', '')));
  }
  function updatePack() {
    const path = interest.selectedOptions[0].dataset.path;
    const coating = path === 'epoxy-resin-1gal-kit.html';
    choice.hidden = !coating;
    const n = quantity.valueAsNumber;
    size.value = '';
    summary.textContent = '';
    if (!quantity.validity.valid || !Number.isSafeInteger(n)) return;
    const format = value => value.toLocaleString('en-US');
    function parts(label, a, b, unit) {
      size.value = label;
      summary.textContent = 'Across ' + format(n) + ' sets: ' + format(a*n) + ' ' + unit +
        ' of Part A (resin) and ' + format(b*n) + ' ' + unit + ' of Part B (hardener).';
      const cents = prices.get(path);
      if (cents && !coating) {
        const cost = (Math.round(cents / (a+b)) / 100).toFixed(2);
        summary.textContent += ' Total ' + format((a+b)*n) + ' ' + unit +
          ' including both parts, about $' + cost + ' per ' + unit + ' before freight and taxes.';
      }
    }
    if (coating) {
      if (fill.value === 'liters') parts('4 L as pictured (2 L each). Please confirm availability and price.', 2, 2, 'L');
      else if (fill.value === 'gallon') parts('Exactly 1 US gal total per kit. Please confirm availability and price.', 0.5, 0.5, 'US gal');
      else {
        size.value = 'Art coating kit. Please confirm actual fill and price (4 L pictured vs 1 US gal).';
        summary.textContent = 'The pictured bottles total 4 L. One US gallon is about 3.79 L.';
      }
      summary.textContent += ' Confirm the requested fill and price before ordering.';
      if (fill.value === 'gallon') subtotal.textContent = 'Quote required';
    } else if (path === 'clear-epoxy-resin-kit.html') {
      parts('1 kg (500 g each)', 0.5, 0.5, 'kg');
      summary.textContent += ' These are pack weights. Mix equal volumes.';
    } else if (path === 'epoxy-resin-2gal-kit.html') parts('2 gal (1 gal each)', 1, 1, 'gal');
    else if (path === 'deep-pour-epoxy-resin-3gal-kit.html') parts('3 gal (2 gal A and 1 gal B)', 2, 1, 'gal');
  }
  interest.addEventListener('change', updatePack);
  quantity.addEventListener('input', updatePack);
  fill.addEventListener('change', () => interest.dispatchEvent(new Event('change')));
  window.addEventListener('pageshow', updatePack);
  updatePack();
})();
