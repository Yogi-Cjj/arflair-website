(() => {
  const form = document.querySelector('#river-resin-calculator');
  if (!form) return;

  const output = form.querySelector('output');
  const litersPerUSGallon = 3.785411784;
  const format = new Intl.NumberFormat('en', { maximumSignificantDigits: 4 });

  form.addEventListener('input', () => {
    output.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const length = form.elements.namedItem('length').valueAsNumber;
    const width = form.elements.namedItem('width').valueAsNumber;
    const depth = form.elements.namedItem('depth').valueAsNumber;
    const liters = length * width * depth / 1000;
    if (!Number.isFinite(liters) || liters <= 0) {
      output.textContent = 'Enter dimensions that can be calculated.';
      return;
    }

    const gallons = liters / litersPerUSGallon;
    const comparison = gallons > 3
      ? 'This estimate exceeds one nominal 3 US gal kit.'
      : 'This estimate is within 3 US gal before adding any reserve.';
    output.textContent = 'Estimated mixed resin: ' + format.format(liters) + ' L ('
      + format.format(gallons) + ' US gal). ' + comparison
      + ' Confirm the mixed yield before ordering and allow extra for losses or trial pours.';
  });

  form.hidden = false;
})();
