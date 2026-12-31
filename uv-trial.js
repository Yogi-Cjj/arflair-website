(() => {
  const tool = document.getElementById('uv-trial');
  const options = [...document.querySelectorAll('[data-order-planner] option[data-grams]')];
  const cards = [...document.querySelectorAll('article.product')];
  const formats = {'uv-resin-250g.html':'250 g', 'uv-resin-500g.html':'500 g', 'uv-resin-1000g.html':'1 kg jug', 'uv-resin-1000g-twin-pack.html':'2 × 500 g'};
  const packs = options.map(option => {
    const card = cards.find(row => row.querySelector('h3 a')?.getAttribute('href') === option.dataset.path);
    const price = card?.querySelector('.product-card-price strong')?.textContent.trim();
    const link = card?.querySelector('.quote-product-button');
    if (!formats[option.dataset.path] || !link || !/^\$\d+\.\d{2}$/.test(price)) return null;
    return {label: formats[option.dataset.path], grams: Number(option.dataset.grams),
      cents: Number(price.slice(1).replace('.', '')), url: link.href};
  });
  if (packs.length !== 4 || packs.includes(null)) return;
  const inputs = [...tool.querySelectorAll('input')];
  const result = tool.querySelector('.trial-result');
  const costs = tool.querySelector('.trial-costs');
  const rows = tool.querySelector('tbody');
  const fmt = n => n.toLocaleString('en-US', {maximumSignificantDigits: 6});
  const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  function refresh() {
    rows.replaceChildren();
    costs.hidden = true;
    const [before, after, good, target] = inputs.map(el => el.valueAsNumber);
    if (inputs.some(el => !el.validity.valid) || before <= after) {
      result.textContent = 'Enter weights to two decimal places with the starting weight above the ending weight. Use positive whole numbers for pieces.';
      return;
    }
    const used = Math.round(before * 100) - Math.round(after * 100);
    const required = used * target / (100 * good);
    if (required > 999999 * 250) {
      result.textContent = 'Enter a smaller batch to compare up to 999,999 sets.';
      return;
    }
    result.textContent = fmt(used / 100) + ' g used for ' + fmt(good) + ' usable pieces. About ' +
      fmt(used / (100 * good)) + ' g per piece. Plan for ' + fmt(required) + ' g for ' + fmt(target) + ' pieces.';
    for (const pack of packs) {
      const count = Math.ceil(used * target / (100 * good * pack.grams));
      const row = rows.insertRow();
      const header = document.createElement('th');
      header.scope = 'row';
      header.textContent = pack.label;
      row.append(header);
      row.insertCell().textContent = count.toLocaleString('en-US');
      row.insertCell().textContent = fmt(count * pack.grams - required) + ' g';
      row.insertCell().textContent = dollars.format(count * pack.cents / 100);
      const url = new URL(pack.url);
      url.searchParams.set('quote_source','uv_sourcing_guide');
      url.searchParams.set('quantity',count);
      url.searchParams.set('size',pack.label + ' per set. Target ' + target + ' charms, about ' + fmt(required) + ' g total. Please confirm freight.');
      url.hash = 'quote-form-title';
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = 'Request';
      link.setAttribute('aria-label','Request a quote for ' + count + ' × ' + pack.label);
      row.insertCell().append(link);
    }
    costs.hidden = false;
  }
  tool.addEventListener('input', refresh);
  tool.querySelector('button').addEventListener('click', () => {
    if (costs.hidden) return;
    const sheet = document.createElement('section');
    sheet.id = 'uv-paper';
    function add(tag, value) {
      const el = document.createElement(tag);
      el.textContent = value;
      sheet.append(el);
    }
    add('h1','ArFlair UV resin charm trial');
    add('p','Date _______________    Mold _______________    Resin lot _______________');
    add('p','Bottle before ' + inputs[0].value + ' g, after ' + inputs[1].value + ' g. ' + result.textContent);
    sheet.append(tool.querySelector('table').cloneNode(true), costs.querySelector('p').cloneNode(true));
    add('p','Actual batch weight used ________ g     Usable pieces ________    Rejects ________');
    add('p','Notes _________________________________________________________________');
    add('small','www.arflairresin.com/collection-uv-resin.html#uv-trial');
    document.body.append(sheet);
    document.body.classList.add('uv-print');
    try {
      document.dispatchEvent(new Event('uv-trial-print'));
      window.print();
    } finally {
      sheet.remove();
      document.body.classList.remove('uv-print');
    }
  });
  function openLinkedTool() {
    if (location.hash !== '#uv-trial') return;
    tool.open = true;
    tool.scrollIntoView();
  }
  tool.hidden = false;
  refresh();
  openLinkedTool();
  window.addEventListener('hashchange', openLinkedTool);
  window.addEventListener('pageshow', refresh);
})();
