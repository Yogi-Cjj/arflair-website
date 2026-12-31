(() => {
  const record = document.getElementById('mica-record');
  const button = document.getElementById('mica-print');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paper = record.cloneNode(true);
    paper.id = 'mica-paper';
    paper.className = '';
    paper.querySelector('button').remove();
    paper.querySelector('.mica-help').remove();
    const originals = record.querySelectorAll('input');
    paper.querySelectorAll('input').forEach((input, i) => {
      const text = document.createElement('output');
      text.textContent = originals[i].value;
      input.replaceWith(text);
    });
    document.body.append(paper);
    document.body.classList.add('mica-print');
    try {
      document.dispatchEvent(new Event('mica-print-request'));
      window.print();
    } finally {
      document.body.classList.remove('mica-print');
      paper.remove();
    }
  });

  const panel = document.getElementById('mica-yield');
  const inputs = [...panel.querySelectorAll('input')];
  const result = panel.querySelector('output');
  const format = new Intl.NumberFormat('en-US', {maximumSignificantDigits: 6});
  function update() {
    if (inputs.some(field => !field.validity.valid)) {
      result.textContent = 'Enter a positive weight and whole numbers of pieces within the field limits.';
      return;
    }
    const [weight, trial, target] = inputs.map(field => field.valueAsNumber);
    const grams = weight * target / trial;
    const jars = Math.ceil((grams / 3) * (1 - Number.EPSILON));
    result.textContent = 'At your trial yield, allow about ' + format.format(grams) +
      ' g of one shade, or ' + jars.toLocaleString('en-US') +
      (jars === 1 ? ' jar' : ' jars') + ' of 3 g each, before extra waste.';
  }
  panel.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  panel.hidden = false;
  update();
})();
