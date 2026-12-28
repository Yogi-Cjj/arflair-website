(()=>{if(document.getElementById('arflair-analytics'))return;const tag=document.createElement('script');tag.id='arflair-analytics';tag.async=true;tag.src='/analytics.js?v=20261210-candle-dye-bleeding';document.head.append(tag)})();
const quoteForm=document.querySelector('#quote-request-form');
const ready=document.querySelector('#quote-ready');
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
let references=[],preparedBrief='';
const fileInput=document.querySelector('#quote-files');
const fileList=document.querySelector('#quote-file-list');
const fileError=document.querySelector('#quote-file-error');
function quantityLabel(range){
  if (!exactQuantity || requestedQuantityRange !== range) return range;
  const exact = exactQuantity + ' ' + (quantityUnit || (exactQuantity === 1 ? 'set' : 'sets'));
  return exact === range ? exact : exact + ' (' + range + ')';
}
function refreshSummary(){document.querySelector('#summary-product').textContent=fields.product.value||'Not selected yet';document.querySelector('#summary-quantity').textContent=quantityLabel(fields.quantity.value.trim())||'To be confirmed';document.querySelector('#summary-packaging').textContent=fields.packaging.value;}
quoteForm.addEventListener('input',refreshSummary);quoteForm.addEventListener('change',refreshSummary);
function renderFiles(){fileList.replaceChildren();references.forEach((file,index)=>{const li=document.createElement('li'),name=document.createElement('span'),remove=document.createElement('button');name.textContent=file.name+' · '+(file.size/1024/1024<.1?Math.ceil(file.size/1024)+' KB':(file.size/1024/1024).toFixed(1)+' MB');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remove '+file.name);remove.addEventListener('click',()=>{references.splice(index,1);renderFiles()});li.append(name,remove);fileList.append(li)});}
fileInput.addEventListener('change',()=>{const errors=[];for(const file of fileInput.files){if(!/\.(png|jpe?g|webp|pdf)$/i.test(file.name)){errors.push(file.name+': choose a PNG, JPG, WebP or PDF file.');continue}if(file.size>10*1024*1024){errors.push(file.name+': the maximum file size is 10 MB.');continue}if(references.some(f=>f.name===file.name&&f.size===file.size))continue;if(references.length>=5){errors.push('You can prepare up to 5 reference files.');continue}references.push(file)}fileError.textContent=errors.join(' ');fileInput.value='';renderFiles()});
quoteForm.addEventListener('submit',e=>{e.preventDefault();if(!quoteForm.reportValidity())return;const data=new FormData(quoteForm);const value=k=>String(data.get(k)||'').trim();const lines=["Hi ArFlair, I'd like to request a quote.",'Website inquiry: '+quoteSourcePath(),'','CONTACT','Name: '+value('name'),'Company / brand: '+(value('company')||'Not specified'),'Email: '+value('email'),'WhatsApp / phone: '+(value('phone')||'Not specified'),'Country / region: '+value('country'),'','PROJECT','Inquiry type: '+value('projecttype'),'Product: '+value('product'),'Estimated quantity: '+quantityLabel(value('quantity')),'Packaging: '+value('packaging'),'Project stage: '+value('stage'),'Delivery destination: '+(value('destination')||'To be discussed'),'Target timeline: '+(value('timeline')||'To be discussed')];if(value('details'))lines.push('','Additional details:',value('details'));if(value('reference'))lines.push('','Reference link: '+value('reference'));if(references.length)lines.push('','Reference files to attach in chat:',...references.map(f=>'• '+f.name));if(data.has('confidentiality'))lines.push('','Please discuss confidentiality with me before I share design files.');lines.push('','Please advise on suitable products, quotation details and sample options.');preparedBrief=lines.join('\n');document.querySelector('#quote-brief-preview').value=preparedBrief;document.querySelector('#quote-whatsapp-link').href='https://api.whatsapp.com/send/?phone=8618022093149&type=phone_number&app_absent=0&lang=en&text='+encodeURIComponent(preparedBrief);document.querySelector('#quote-email-link').href='mailto:sales@arflairresin.com?subject='+encodeURIComponent('ArFlair quote request: '+(value('product')||'resin project'))+'&body='+encodeURIComponent(preparedBrief);document.querySelector('#quote-attachment-reminder').textContent=references.length?'Remember to attach '+references.length+' reference file'+(references.length===1?'':'s')+' in WhatsApp. Your files have not been uploaded.':'Your request has not been sent. Choose WhatsApp or email, then complete the send step.';quoteForm.hidden=true;ready.hidden=false;ready.focus();ready.scrollIntoView({behavior:'smooth',block:'start'});});
document.querySelector('#quote-edit').addEventListener('click',()=>{ready.hidden=true;quoteForm.hidden=false;fields.product.focus();document.querySelector('.quote-form-heading').scrollIntoView({behavior:'smooth',block:'start'})});
document.querySelector('#quote-download').addEventListener('click',()=>{if(!preparedBrief)return;const url=URL.createObjectURL(new Blob([preparedBrief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='arflair-quote-request.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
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
const originalHint = fields.details.placeholder;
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
  fields.details.required = branded;
  document.querySelector('#quote-custom-required').hidden = !branded;
  fields.details.placeholder = branded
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
if(prefill && prefill !== privateType){const known=[...fields.product.options].find(o=>o.value.toLowerCase()===prefill.toLowerCase());if(known)fields.product.value=known.value;else{fields.product.value='Multiple Products / Custom Project';fields.details.value=prefill.slice(0,2500)}}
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
    fields.details.value += (fields.details.value ? '\n' : '') + 'Project: ' + pieces + ' pieces at ' + ml +
      ' mL each. Mixed epoxy before losses: ' + total.toLocaleString('en-US', {maximumFractionDigits:3}) +
      ' mL. Please confirm mixed volume per set and sets needed for this project.';
  }
}
const depthMm = Number(productOptions.get('depth_mm'));
if (depthMm >= 0.01 && depthMm <= 10000 && ['casting_collection','deep_pour_collection'].includes(productOptions.get('quote_source'))) {
  fields.details.value += (fields.details.value ? '\n' : '') + 'Planned depth per layer for review: ' + depthMm + ' mm';
}
const moldList = productOptions.get('mold_list');
if (moldList && prefill === 'Wholesale Silicone Molds' && productOptions.get('quote_source') === 'silicone_mold_sourcing_guide') {
  fields.details.value = 'Please quote each design separately and confirm freight.\n' + moldList.slice(0, 1200);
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
    fields.details.value = 'Single shade only. Target weight: ' + grams + ' g. Reference assortment: ' +
      reference + '. Please confirm availability, minimum order, bulk price and sample options.';
  }
  if (code) fields.details.value += (fields.details.value ? '\n' : '') + 'Requested shade: ' + code;
}
const requestedSize=(productOptions.get('size')||'').trim().slice(0,120);
if(requestedSize)fields.details.value+=(fields.details.value?'\n':'')+'Preferred size: '+requestedSize;
refreshSummary();
