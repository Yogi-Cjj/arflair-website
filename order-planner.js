(() => {
  const panel = document.querySelector('[data-order-planner]');
  if (!panel) return;
  const form = panel.querySelector('form');
  const {interest, quantity} = form.elements;
  const target = form.elements.targetGrams;
  const weightNote = panel.querySelector('[data-weight-note]');
  const gramsFormat = new Intl.NumberFormat('en-US', {maximumFractionDigits: 1});
  const total = panel.querySelector('output');
  const count = panel.querySelector('[data-count]');
  const details = panel.querySelector('[data-link]');
  const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
  const goods = new Map();
  for (const card of document.querySelectorAll('article.product')) {
    const url = card.querySelector('.quote-product-button')?.href;
    const product = card.querySelector('h3 a');
    if (!url || !product) continue;
    const params = new URL(url).searchParams;
    const key = params.get('interest');
    const price = card.querySelector('.product-card-price strong')?.textContent.trim();
    const moq = Array.from(card.querySelectorAll('dt')).find(el => el.textContent.trim() === 'MOQ')?.nextElementSibling?.textContent.trim().match(/^(\d+) (sets?|pcs)$/i);
    if (!key || !price || !/^\$\d+\.\d{2}$/.test(price) || !moq) continue;
    goods.set(product.getAttribute('href'), {key, size:params.get('size') || '', cents:Number(price.slice(1).replace('.', '')), min:Number(moq[1]), unit:moq[2]==='pcs'?'pieces':'sets', product});
  }
  for (const option of interest.options) {
    const item = goods.get(option.dataset.path);
    if (!item) return;
    option.value = item.key;
  }
  const bestPanel = panel.querySelector('#plaster-best');
  function comparePlaster(requested) {
    const packs = Array.from(interest.options, option => ({
      kg: Number(option.dataset.grams) / 1000,
      ...goods.get(option.dataset.path)
    })).sort((a,b) => a.cents/a.kg - b.cents/b.kg);
    const [base, second, third] = packs;
    // For integer kg packs, base.kg copies of any other size can be
    // replaced by equal weight in the cheapest per-kg pack at no extra cost.
    let best;
    const need = Math.ceil(requested / 1000);
    for (let j=0; j<base.kg; j++) {
      for (let k=0; k<base.kg; k++) {
        const otherKg = j*second.kg + k*third.kg;
        const i = Math.max(0, Math.ceil((need-otherKg)/base.kg));
        const cents = i*base.cents + j*second.cents + k*third.cents;
        const kg = otherKg + i*base.kg;
        if (!best || cents < best.cents || (cents === best.cents && kg < best.kg))
          best = {cents, kg, counts:[i,j,k], total:i+j+k};
      }
    }
    const sizes = packs.map((p,i) => best.counts[i] ? best.counts[i] + ' × ' + p.kg + ' kg' : '').filter(Boolean).join(' + ');
    bestPanel.querySelector('p').textContent = sizes + ' = ' + best.kg + ' kg for ' +
      dollars.format(best.cents/100) + '. Surplus: ' + gramsFormat.format(best.kg*1000-requested) + ' g.';
    const url = new URL(form.action);
    url.searchParams.set('quote_source', 'plaster_collection');
    url.searchParams.set('interest', 'Plaster Casting Powder Wholesale');
    url.searchParams.set('quantity', best.total);
    url.searchParams.set('size', sizes + '. Dry powder target: ' + requested + ' g.');
    bestPanel.querySelector('a').href = url.href;
  }
  const capacity = panel.querySelector('[data-capacity]');
  if (capacity && location.hash === '#bookmark-order') {
    const bookmark = interest.querySelector('option[data-path="silicone-bookmark-molds.html"]');
    if (bookmark) bookmark.selected = true;
  }
  function update() {
    const item = goods.get(interest.selectedOptions[0].dataset.path);
    if (form.elements.size) form.elements.size.value = item.size;
    quantity.min = item.min;
    if (target) {
      const grams = Number(interest.selectedOptions[0].dataset.grams);
      const requested = target.valueAsNumber;
      const automatic = target.validity.valid && requested > 0;
      if (bestPanel) {
        bestPanel.hidden = !automatic;
        const kg = grams / 1000;
        form.elements.size.value = kg + ' kg kit' + (automatic ? '. Dry powder target: ' + requested + ' g.' : '');
        if (automatic) comparePlaster(requested);
      }
      quantity.readOnly = automatic;
      if (automatic) {
        const packs = Math.ceil(requested / grams);
        const units = Math.max(item.min, packs);
        quantity.value = String(units);
        const extra = gramsFormat.format(units * grams - requested);
        weightNote.textContent = (packs < item.min ? 'Minimum order applied. ' : '') +
          gramsFormat.format(units * grams) + ' g total · ' + extra +
          ' g left over. Clear the weight to edit quantity.';
      } else {
        weightNote.textContent = target.validity.valid
          ? 'Enter a weight to calculate the order quantity, or leave blank to enter it yourself.'
          : 'Enter 0.1 to 99,999,999 g in steps of 0.1 g.';
      }
    }
    count.textContent = 'Quantity (' + item.unit + ', min. ' + item.min + ')';
    const pouchStatus = panel.querySelector('[data-pouch-status]');
    if (pouchStatus) {
      const card = item.product.closest('article');
      const stock = Array.from(card.querySelectorAll('dt')).find(el => el.textContent.trim() === 'STOCK')?.nextElementSibling?.textContent.trim();
      const unavailable = stock === 'Out of stock';
      count.textContent = 'Quantity (pouches, min. ' + item.min + ')';
      pouchStatus.textContent = unavailable ? 'Out of stock. The subtotal is for planning only. Ask about restocking and samples.' : 'Confirm stock and freight for your quantity.';
      form.querySelector('button[type=submit]').textContent = unavailable ? 'Check restock timing' : 'Request a quote';
      form.elements.size.value = '16 oz (454 g)' + (unavailable ? '. Please confirm restock timing.' : '') +
        (target.value && target.validity.valid ? ' Target material: ' + target.valueAsNumber + ' g.' : '');
    }
    if (capacity) {
      const cavities = Number(interest.selectedOptions[0].dataset.cavities);
      capacity.hidden = !cavities || !quantity.validity.valid;
      capacity.textContent = capacity.hidden ? '' : 'Up to ' +
        gramsFormat.format(cavities * quantity.valueAsNumber) +
        ' castings per pour with all cavities filled, before rejects.';
    }
    details.href = item.product.href;
    details.textContent = item.product.textContent;
    total.textContent = target && !target.validity.valid ? 'Check weight' : quantity.validity.valid
      ? dollars.format(item.cents * quantity.valueAsNumber / 100)
      : 'Enter a whole number from ' + item.min + ' to 999,999';
  }
  interest.addEventListener('change', update);
  if (target) target.addEventListener('input', update);
  quantity.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
  const list = panel.querySelector('#mold-list');
  if (!list) return;
  const basket = list.querySelector('#mold-basket');
  const rows = basket.querySelector('ul');
  const selected = new Map();
  const save = list.querySelector('#save-design');
  function renderList() {
    rows.replaceChildren();
    basket.hidden = !selected.size;
    let cents = 0;
    const lines = [];
    for (const [item, n] of selected) {
      const line = item.product.textContent.trim() + ' — ' + n + ' ' + item.unit;
      lines.push(line);
      cents += item.cents * n;
      const row = document.createElement('li');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid #ded4eb';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.style.width = 'auto';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + item.product.textContent);
      remove.onclick = () => { selected.delete(item); renderList(); save.focus(); };
      row.append(line + ' · ' + dollars.format(item.cents * n / 100), remove);
      rows.append(row);
    }
    list.querySelector('#mold-sum').textContent = 'Estimated subtotal: ' + dollars.format(cents / 100);
    const url = new URL(form.action);
    url.searchParams.set('quote_source', form.elements.quote_source.value);
    url.searchParams.set('interest', 'Wholesale Silicone Molds');
    url.searchParams.set('mold_list', lines.join('\n'));
    list.querySelector('#mold-request').href = url.href;
  }
  save.onclick = () => {
    if (!form.reportValidity()) return;
    selected.set(goods.get(interest.selectedOptions[0].dataset.path), quantity.valueAsNumber);
    renderList();
  };
  list.hidden = false;
})();
