(()=>{if(document.getElementById('arflair-analytics'))return;const tag=document.createElement('script');tag.id='arflair-analytics';tag.async=true;tag.src='/analytics.js?v=brief1230';document.head.append(tag)})();
const quoteForm=document.querySelector('#quote-request-form');

const fields=quoteForm.elements;
const productOptions=new URLSearchParams(location.search);

const inquirySourcePaths=new Map([
  ['sphere_guide','/journal/epoxy-or-uv.html'],
  ['sculpture_guide','/journal/epoxy-or-uv.html'],
  ['mica_collection','/collection-colorshift.html'],
  ['paste_collection','/collection-pigment-pastes.html'],
  ['home_brand','/'],
  ['brand_resin','/private-label-resin.html'],
  ['deep_pour_collection','/collection-deep-pour-resin.html'],
  ['remeltable_collection','/collection-silicone-mold-making.html'],
  ['custom_kit','/custom-resin-diy-craft-kits.html'],
  ['kit_guide','/journal/private-label-diy-kit.html'],
  ['deep_pour_3gal','/deep-pour-epoxy-resin-3gal-kit.html'],
  ['plaster_5kg','/plaster-casting-powder-5kg-kit.html'],
  ['epoxy_collection','/collection-epoxy-resin.html'],
  ['casting_collection','/collection-casting-resin.html'],
  ['epoxy_art_1gal','/epoxy-resin-1gal-kit.html'],
  ['chameleon_mica_guide','/journal/chameleon-mica-powder-for-epoxy-resin.html'],
  ['plaster_bubble_guide','/journal/reduce-air-bubbles-in-plaster-casting.html'],
  ['uv_cure_guide','/journal/uv-resin-curing-troubleshooting.html'],
  ['cloudy_epoxy_mold_guide','/journal/cloudy-epoxy-resin-after-demolding.html'],
  ['epoxy_fisheyes_guide','/journal/epoxy-fisheyes-and-craters.html'],
  ['glow_powder_epoxy_guide','/journal/glow-powder-in-epoxy-resin.html'],
  ['remeltable_mold_epoxy_guide','/journal/remeltable-mold-maker-for-epoxy.html'],
  ['ocean_wave_lacing_guide','/journal/ocean-wave-epoxy-white-lacing.html'],
  ['resin_bookmark_bending_guide','/journal/why-resin-bookmarks-bend.html'],
  ['pressed_flower_casting_guide','/journal/dried-flower-casting.html'],
  ['epoxy_crystallization_guide','/journal/epoxy-resin-crystallization-in-bottle.html'],
  ['soy_wax_frosting_guide','/journal/soy-wax-frosting-colored-candles.html'],
  ['layered_candle_dye_bleeding_guide','/journal/candle-dye-bleeding-in-layered-candles.html'],
  ['plaster_water_marks_guide','/journal/water-marks-on-plaster-trays-and-coasters.html'],
  ['clear_epoxy_yellowing_guide','/journal/why-clear-epoxy-resin-turns-yellow.html'],
  ['silicone_mold_sticking_guide','/journal/epoxy-resin-sticking-to-silicone-mold.html'],
  ['epoxy_river_guide','/journal/river-table-resin-guide.html'],
  ['plaster_collection','/collection-resin-casting-powder.html'],
  ['plaster_guide','/journal/wholesale-plaster-casting-powder.html'],
  ['plaster_calculator','/journal/casting-powder-project-planning.html'],
  ['candle_dye_collection','/collection-candle-dye.html'],
  ['new_arrivals_collection','/collection-new-arrivals.html'],
  ['pigments_sourcing_guide','/collection-colors-pigments.html'],
  ['uv_250g','/uv-resin-250g.html'],
  ['uv_sourcing_guide','/collection-uv-resin.html'],
  ['silicone_mold_sourcing_guide','/collection-silicone-molds.html'],
  ['candle_dye_product','/candle-dye-24-color-set.html'],
]);

function quoteSourcePath(){
  const sourcePath=inquirySourcePaths.get(productOptions.get('quote_source'));
  if(sourcePath)return sourcePath;
  if(!document.referrer)return location.pathname;
  const referrer=new URL(document.referrer);
  if(referrer.origin!==location.origin)return location.pathname;
  return /^\/(?:journal\/)?[a-z0-9-]+\.html$|^\/$/.test(referrer.pathname)
    ?referrer.pathname
    :location.pathname;
}
function quantityLabel(range){
  if (!exactQuantity || !requestedQuantityRange || requestedQuantityRange !== range) return range;
  const exact = exactQuantity + ' ' + (quantityUnit || (exactQuantity === 1 ? 'set' : 'sets'));
  return exact === range ? exact : exact + ' (' + range + ')';
}
function refreshSummary(){document.querySelector('#summary-product').textContent=fields.product.value||'Not selected yet';document.querySelector('#summary-quantity').textContent=quantityLabel(fields.quantity.value.trim())||'To be confirmed';document.querySelector('#summary-packaging').textContent=fields.packaging.value;}
quoteForm.addEventListener('input',refreshSummary);quoteForm.addEventListener('change',refreshSummary);
const quoteInterestAliases=new Map([
  ['10-Color Chameleon Mica Powder Set for Resin Art','10-Color Chameleon Mica Powder Set for Resin Art (10 × 3 g)'],
  ['Chameleon Powder for Resin Art, 3 g','10-Color Chameleon Mica Powder Set for Resin Art (10 × 3 g)'],
  ['20-Color Chameleon Pigment Powder Set for Resin','20-Color Chameleon Mica Powder Set for Epoxy Resin'],
  ['Glow in the Dark Pigment Powder Set for Resin Art','Glow-in-the-Dark Pigment Powder Set for Resin'],
  ['Ocean Wave Epoxy Resin Pigment Set – 4 Colors','Ocean Wave Epoxy Resin Pigment Set, 4 × 50 mL'],
  ['Christmas Silicone Ornament Mold Set for Resin','Christmas Silicone Ornament Molds for Resin'],
  ['6-Cavity Hamster Silicone Mold for Resin Crafts','6-Cavity Hamster Silicone Mold for Resin and Candles'],
  ['1 gal epoxy sample','1 gal Epoxy Resin Kit for Art Coatings'],
  ['Private Label Project','Private Label / OEM / ODM']
]);
const interest=productOptions.get('interest');
const prefill=quoteInterestAliases.get(interest) || interest;
const privateType = 'Private Label / OEM / ODM';
const kitType = 'Custom DIY Kit Project';
const kitProduct = 'Custom Resin DIY Craft Kits';
const originalHint = fields.namedItem("message").placeholder;
const guideHints = new Map([
  ['sphere_guide', 'Include the sphere diameter, mold count, inserts and workshop temperature.'],
  ['sculpture_guide', 'Include the thickest section, smallest feature, mold material and piece count.'],
  ['plaster_calculator', 'Describe the mold size, target finish and number of pieces you plan to cast.'],
  ['clear_epoxy_yellowing_guide', 'Include cast dimensions, display conditions and when you noticed the tint.'],
  ['silicone_mold_sticking_guide', 'Describe the shape, opening width, casting depth and where the piece catches.']
]);
const buyerHints = new Map([
  ['Reusable Silicone Bookmark Molds for Resin Casting', 'Include the finished bookmark length, width and thickness you need (mm or inches), sleeve size, set quantity and delivery postal code.'],
  ['Wholesale Craft Pigment Powders', 'Describe your resin, desired finish, colors, quantity per color and delivery ZIP or postal code.'],
  ['Wholesale Silicone Molds', 'List the mold designs, dimensions, casting material and quantity per design.'],
  ['Custom Silicone Craft Molds', 'Include finished piece dimensions, cavity count, casting material and number of molds. Add a sketch or photo if available.'],
  ['10-Color Chameleon Mica Powder Set for Resin Art (10 × 3 g)', 'Each set has 10 colors, 3 g each (30 g total). Include set count, preferred shades and delivery ZIP or postal code.'],
  ['20-Color Chameleon Mica Powder Set for Epoxy Resin', 'Each set has 20 colors, 3 g each (60 g total). Include set count, preferred shades and delivery ZIP or postal code.']
]);
function updateProjectHint(){
  const sampleHint = fields.stage.value === 'Requesting samples' && fields.product.value.toLowerCase() === prefill?.toLowerCase()
    ? guideHints.get(productOptions.get('quote_source')) : null;
  const branded = fields.projecttype.value === privateType;

  fields.namedItem("message").placeholder = branded
    ? 'Describe the product, pack size, label artwork, target market and packaging needs.'
    : fields.projecttype.value === kitType
      ? 'Describe the finished project, pieces per kit, tools, colors and instructions.'
      : sampleHint || buyerHints.get(fields.product.value) || originalHint;
}
const supportsBranding = [kitProduct, 'Epoxy Resin Wholesale', 'Wholesale Clear UV Resin'].includes(prefill)
  || [...fields.product.options].some(o => o.value === prefill && o.dataset.privateLabel === 'yes');
if(prefill === privateType || (supportsBranding && productOptions.get('project') === 'private-label')){
  fields.projecttype.value = privateType;
  fields.packaging.value = 'Private-label packaging';
} else if(prefill === kitProduct){
  fields.projecttype.value = kitType;
  fields.packaging.value = 'Custom DIY kit packaging';
}
let packagingEdited = false;
fields.packaging.addEventListener('change',()=>{packagingEdited = true});
fields.projecttype.addEventListener('change',()=>{
  updateProjectHint();
  if(!packagingEdited){
    fields.packaging.value = fields.projecttype.value === privateType ? 'Private-label packaging'
      : fields.projecttype.value === kitType ? 'Custom DIY kit packaging' : 'To be discussed';
  }
});
if(prefill && prefill !== privateType){const known=[...fields.product.options].find(o=>o.value.toLowerCase()===prefill.toLowerCase());if(known)fields.product.value=known.value;else{fields.product.value='Multiple Products / Custom Project';fields.namedItem("message").value=prefill.slice(0,2500)}}
if(productOptions.get('inquiry')==='sample')fields.stage.value='Requesting samples';
updateProjectHint();
fields.product.addEventListener('change', updateProjectHint);
fields.stage.addEventListener('change', updateProjectHint);
const requestedQuantity=productOptions.get('quantity');
const exactQuantity=/^\d{1,9}$/.test(requestedQuantity)?Number(requestedQuantity):0;
let requestedQuantityRange='';
const defaultQuantities = [...fields.quantity.options];
let quantityUnit = '', quantityMinimum = 50;
function syncMoldQuantities(){
  const unit = fields.product.selectedOptions[0]?.dataset.moldUnit || '';
  const minimum = Number(fields.product.selectedOptions[0]?.dataset.moldMin || 50);
  if(unit === quantityUnit && minimum === quantityMinimum) return;
  quantityMinimum = minimum;
  quantityUnit = unit;
  requestedQuantityRange = '';
  const options = unit ? [defaultQuantities[0], ...[
    ...(minimum === 100 ? [[1,'Under 100']] : [[1,'Under 50'], [50,'50'], [51,'51-99']]), [100,'100-299'],
    [300,'300-999'], [1000,'1000-4999'], [5000,'5000+']
  ].map(([min,label])=>{
    const suffix = minimum === 100 && min === 1 ? ' (sample inquiry)' : '';
    const option = new Option(label+' '+unit+suffix);
    option.dataset.minQuantity = min;
    return option;
  })] : defaultQuantities;
  fields.quantity.replaceChildren(...options);
  fields.quantity.value = '';
}
fields.product.addEventListener('input',syncMoldQuantities);
fields.product.addEventListener('change',syncMoldQuantities);
syncMoldQuantities();
if(exactQuantity>0){
  const range=[...fields.quantity.options].reverse()
    .find(option=>option.dataset.minQuantity && exactQuantity>=Number(option.dataset.minQuantity));
  if(!range && !quantityUnit){
      const custom = new Option(exactQuantity + (exactQuantity===1?' set':' sets'));
      fields.quantity.add(custom);
      fields.quantity.value = custom.value;
    }
    if(range){
      requestedQuantityRange=range.value;
    fields.quantity.value=range.value;
    fields.quantity.addEventListener('change',()=>{requestedQuantityRange=''});
  }
}
if (productOptions.get('quote_source') === 'casting_collection') {
  const ml = Number(productOptions.get('piece_ml'));
  const pieces = Number(productOptions.get('pieces'));
  const total = ml * pieces;
  if (ml >= 0.001 && Number.isSafeInteger(pieces) && pieces > 0 && total <= Number.MAX_SAFE_INTEGER) {
    fields.namedItem("message").value += (fields.namedItem("message").value ? '\n' : '') + 'Project: ' + pieces + ' pieces at ' + ml +
      ' mL each. Mixed epoxy before losses: ' + total.toLocaleString('en-US', {maximumFractionDigits:3}) +
      ' mL. Please confirm mixed volume per set and sets needed for this project.';
  }
}
const depthMm = Number(productOptions.get('depth_mm'));
if (depthMm >= 0.01 && depthMm <= 10000 && ['casting_collection','deep_pour_collection'].includes(productOptions.get('quote_source'))) {
  fields.namedItem("message").value += (fields.namedItem("message").value ? '\n' : '') + 'Planned depth per layer for review: ' + depthMm + ' mm';
}
const moldList = productOptions.get('mold_list');
if (moldList && prefill === 'Wholesale Silicone Molds' && productOptions.get('quote_source') === 'silicone_mold_sourcing_guide') {
  fields.namedItem("message").value = 'Please quote each design separately and confirm freight.\n' + moldList.slice(0, 1200);
  const perDesign = new Option('See quantities by design below');
  fields.quantity.add(perDesign);
  perDesign.selected = true;
  fields.product.addEventListener('change', () => perDesign.remove(), {once:true});
}
if (productOptions.get('quote_source') === 'pigments_sourcing_guide') {
  const code = (productOptions.get('shade_code') || '').trim().slice(0,40);
  const grams = Number(productOptions.get('shade_grams'));
  if (productOptions.get('single_shade') === 'yes' && grams >= 0.1 && grams <= 99999 && !exactQuantity) {
    const weightOption = new Option(grams + ' g of one shade');
    fields.quantity.add(weightOption);
    weightOption.selected = true;
    fields.product.addEventListener('change', () => weightOption.remove(), {once:true});
    const reference = (productOptions.get('shade_reference') || '').slice(0,60);
    fields.namedItem("message").value = 'Single shade only. Target weight: ' + grams + ' g. Reference assortment: ' +
      reference + '. Please confirm availability, minimum order, bulk price and sample options.';
  }
  if (code) fields.namedItem("message").value += (fields.namedItem("message").value ? '\n' : '') + 'Requested shade: ' + code;
}
const requestedSize=(productOptions.get('size')||'').trim().slice(0,120);
if(requestedSize)fields.namedItem("message").value+=(fields.namedItem("message").value?'\n':'')+(productOptions.get('quote_source')==='uv_250g'?'Sample request: ':'Preferred size: ')+requestedSize;
// Only explicit comparison links may supply an example order.
const orderExamples = new Map([
  ['mold20', ['silicone_mold_sourcing_guide', 'Custom Silicone Craft Molds', '20 molds, 6 cavities each',
    'Please confirm the minimum order for 20 custom trays with six cavities each (120 pieces per pour). Please list tooling, unit price, sample timing and freight separately.']],
  ['mica60', ['pigments_sourcing_guide', 'Wholesale Craft Pigment Powders', '60 g, compare two options',
    'Please quote two alternatives separately, each with shipping. Option A is one 20-color chameleon mica set. Option B is two identical 10-color chameleon mica sets. Each option totals 60 g.']],
  ['mixed100', ['epoxy_collection', 'Epoxy Resin Wholesale', '100 sets, 50 per size',
    'Please quote 50 one-gallon art coating kits and 50 two-gallon batch casting kits. Confirm the actual fill volume per kit and list each line item and freight separately.']]
]);
const example = orderExamples.get(productOptions.get('brief'));
const notes = fields.namedItem('message');
if (example && example[0] === productOptions.get('quote_source') && example[1] === fields.product.value &&
    !fields.quantity.value && !notes.value && !requestedQuantity && !productOptions.has('inquiry') && !productOptions.has('project')) {
  const choice = new Option(example[2]);
  fields.quantity.add(choice);
  fields.quantity.value = choice.value;
  notes.value = example[3];
  function clearExample() {
    if (notes.value === example[3] || notes.value.startsWith(example[3] + '\n')) notes.value = notes.value.slice(example[3].length).replace(/^\n/, '');
    choice.remove();
    fields.product.removeEventListener('change', clearExample);
    fields.quantity.removeEventListener('change', clearExample);
    refreshSummary();
  }
  fields.product.addEventListener('change', clearExample);
  fields.quantity.addEventListener('change', clearExample);
}
refreshSummary();
if (fields.quantity.value || productOptions.has('inquiry') || productOptions.has('project')) quoteForm.querySelector('details').open = true;

const buyerTools = quoteForm.querySelector('.buyer-tools');
if (buyerTools) {
  const feedback = buyerTools.querySelector('[aria-live]');
  buyerTools.hidden = false;
  notes.addEventListener('input', () => { feedback.textContent = ''; });
  buyerTools.addEventListener('click', event => {
    const button = event.target.closest('button[data-request]');
    if (!button || notes.disabled) return;
    const line = button.dataset.request;
    if (notes.value.includes(line)) {
      feedback.textContent = 'Already in your message.';
      return;
    }
    const next = notes.value + (notes.value ? '\n' : '') + line;
    if (next.length > notes.maxLength) {
      feedback.textContent = 'Shorten your message to add this request.';
      return;
    }
    notes.value = next;
    notes.dispatchEvent(new Event('input', {bubbles:true}));
    notes.scrollTop = notes.scrollHeight;
    if (button.hasAttribute('data-freight')) quoteForm.querySelector('details').open = true;
    feedback.textContent = button.hasAttribute('data-freight')
      ? 'Added. Include your quantity and delivery destination below.'
      : 'Added. You can edit the message above.';
  });
}
