(() => {
  const panel = document.querySelector('[data-order-planner]');
  if (!panel) return;
  const form = panel.querySelector('form');
  const {interest, quantity} = form.elements;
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
  function update() {
    const item = goods.get(interest.selectedOptions[0].dataset.path);
    if (form.elements.size) form.elements.size.value = item.size;
    quantity.min = item.min;
    count.textContent = 'Quantity (' + item.unit + ', min. ' + item.min + ')';
    details.href = item.product.href;
    details.textContent = item.product.textContent;
    total.textContent = quantity.validity.valid
      ? dollars.format(item.cents * quantity.valueAsNumber / 100)
      : 'Enter a whole number from ' + item.min + ' to 999,999';
  }
  interest.addEventListener('change', update);
  quantity.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
})();
