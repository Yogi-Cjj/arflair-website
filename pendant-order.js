(() => {
  const el = id => document.getElementById(id)
  const count = el('kit-count'), grams = el('kit-grams'), lamp = el('kit-lamp')
  const link = el('kit-price'), total = el('kit-total')
  const quote = new URL(link.href)
  function update() {
    const n = count.valueAsNumber, g = grams.valueAsNumber
    const units = Math.round(g * 100) * n
    if (!count.validity.valid || !grams.validity.valid || !Number.isSafeInteger(units)) {
      total.textContent = 'Enter 1 to 999,999 kits and a positive weight with up to two decimal places.'
      link.hidden = true
      link.removeAttribute('href')
      return
    }
    const include = lamp.value === 'include'
    total.textContent = (units / 100).toLocaleString('en-US') + ' g of UV resin in total. Pack one clear mold, hardware and instructions in each of the ' + n + ' boxes. ' + (include ? 'UV lamps to pack: ' + n + '.' : 'Buyer supplies the UV lamps.')
    quote.searchParams.set('quantity', n)
    quote.searchParams.set('size', n + ' kits, 1 pendant per kit, ' + g + ' g UV resin, clear mold, hardware, instructions, ' + (include ? '1 UV resin lamp per kit' : 'buyer supplies lamps'))
    link.href = quote.href
    link.hidden = false
  }
  el('pendant-order').addEventListener('input', update)
  window.addEventListener('pageshow', update)
  update()
})()
