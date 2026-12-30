(() => {
  const form = document.getElementById('craft-brief');
  const unit = document.getElementById('craft-unit');
  const material = document.getElementById('craft-material');
  const design = document.getElementById('craft-design');
  const summary = document.getElementById('craft-summary');
  const numbers = [...form.querySelectorAll('input[type=number]')];
  const fmt = n => Number(n.toFixed(5));
  function update() {
    const [length, width, depth, cavities, molds] = numbers.map(input => input.valueAsNumber);
    const dimensions = [length, width, depth];
    const messages = [];
    form.elements.size.value = '';
    if (numbers.slice(0, 3).every(input => input.validity.valid)) {
      const inches = unit.value === 'in';
      const converted = dimensions.map(n => fmt(inches ? n * 25.4 : n / 25.4));
      const entered = dimensions.join(' × ') + ' ' + unit.value;
      messages.push(entered + ' ≈ ' + converted.join(' × ') + (inches ? ' mm' : ' in'));
      form.elements.size.value = [design.value, entered, material.value, cavities + (cavities === 1 ? ' cavity/mold' : ' cavities/mold')].filter(Boolean).join(', ');
    }
    if (numbers.slice(3).every(input => input.validity.valid)) {
      messages.push('Up to ' + (cavities * molds).toLocaleString('en-US') + ' pieces per pour if every cavity is filled.');
    }
    summary.textContent = messages.join(' · ');
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', update);
  form.hidden = false;
  update();
})();
