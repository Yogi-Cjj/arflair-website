(() => {
  const form = document.querySelector('#plaster-batch-calculator');
  if (!form) return;

  const output = form.querySelector('output');
  const format = new Intl.NumberFormat('en', { maximumSignificantDigits: 5 });
  const weight = grams => grams >= 1000 ? format.format(grams / 1000) + ' kg' : format.format(grams) + ' g';

  form.addEventListener('input', () => {
    output.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const trialPowder = form.elements.namedItem('powder').valueAsNumber;
    const usablePieces = form.elements.namedItem('yield').valueAsNumber;
    const targetPieces = form.elements.namedItem('target').valueAsNumber;
    const powderPerPiece = trialPowder / usablePieces;
    const powder = powderPerPiece * targetPieces;
    if (!Number.isFinite(powder) || powder <= 0) {
      output.textContent = 'Enter a powder weight and piece counts that can be calculated.';
      return;
    }
    output.textContent = 'Estimated batch: ' + weight(powder) + ' dry powder and ' + weight(powder / 3)
      + ' water. Powder per usable piece: ' + weight(powderPerPiece) + '.';
    document.dispatchEvent(new Event('plaster-batch-calculated'));
  });

  form.hidden = false;
})();
