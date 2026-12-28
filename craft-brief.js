(() => {
  const form = document.getElementById('craft-brief');
  form.addEventListener('submit', () => {
    const [length, width, depth, cavities, molds] = Array.from(
      form.querySelectorAll('input[type=number]'), input => input.valueAsNumber
    );
    const design = document.getElementById('craft-design').value;
    if (design) {
      form.elements.size.value = design + ', ' + [length,width,depth].join(' × ') +
        ' mm, ' + form.querySelector('select').value + ', cavities/mold: ' + cavities + ', molds: ' + molds;
      return;
    }
    form.elements.size.value = [length, width, depth].join(' × ') +
      ' mm finished piece, ' + form.querySelector('select').value +
      ', cavities per mold: ' + cavities + ', molds: ' + molds;
  });
  form.hidden = false;
})();
