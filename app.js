const productCardImages = {
  "candle-dye-main-01-official-logo.jpg": {
    "thumbnail": "candle-dye-main-01-official-logo-480.webp",
    "medium": "candle-dye-main-01-official-logo-800.webp",
    "width": 1254
  },
  "epoxy-resin-handled-jugs-v1-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "epoxy-resin-handled-jugs-v1-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1254
  },
  "epoxy-1gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "epoxy-1gal-main-00-purple-v1-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1254
  },
  "epoxy-2gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "epoxy-2gal-main-00-purple-v1-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1254
  },
  "epoxy-3gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "epoxy-3gal-main-00-purple-v1-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1254
  },
  "molds.webp": {
    "thumbnail": "molds-card-480.jpg",
    "width": 1254
  },
  "mold-maker-16oz-main-01-brandclean-official-logo.webp": {
    "thumbnail": "mold-maker-16oz-main-01-card-480-brandclean-official-logo.webp",
    "width": 1254
  },
  "mold-maker-16oz-teal-main-01-brandclean-official-logo.webp": {
    "thumbnail": "mold-maker-16oz-teal-main-01-card-480-brandclean-official-logo.webp",
    "width": 1254
  },
  "plaster-1kg-main-01-official-logo.webp": {
    "thumbnail": "plaster-1kg-main-01-card-480-official-logo.webp",
    "width": 1254
  },
  "plaster-3kg-main-01-official-logo.webp": {
    "thumbnail": "plaster-3kg-main-01-card-480-official-logo.webp",
    "width": 1254
  },
  "plaster-5kg-main-01-official-logo.webp": {
    "thumbnail": "plaster-5kg-main-01-card-480-official-logo.webp",
    "width": 1000
  },
  "uv-250g-main-01-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "uv-250g-main-01-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1000
  },
  "uv-500g-main-01-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "uv-500g-main-01-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1000
  },
  "uv-marble-twin-hero-label-art-v1.webp": {
    "thumbnail": "uv-marble-twin-card.webp",
    "width": 1254
  },
  "uv-1000g-main-01-brandclean-official-logo-label-art-v1.webp": {
    "thumbnail": "uv-1000g-main-01-card-480-brandclean-official-logo-label-art-v1.webp",
    "width": 1000
  },
  "chameleon-powder-main-01-official-logo.webp": {
    "thumbnail": "chameleon-powder-main-01-card-480-official-logo.webp",
    "width": 1250
  },
  "chameleon-mica-powder-20-colors-main-01-purple-box-brandclean-official-logo.webp": {
    "thumbnail": "chameleon-mica-powder-20-colors-main-01-purple-box-card-480-brandclean-official-logo.webp",
    "width": 1254
  },
  "ocean-wave-epoxy-resin-pigment-main-01-light-wave-official-logo.webp": {
    "thumbnail": "ocean-wave-epoxy-resin-pigment-main-01-light-wave-card-480-official-logo.webp",
    "width": 1254
  },
  "glow-in-the-dark-powder-set-main-01-confirmed-aurora-official-logo.webp": {
    "thumbnail": "glow-in-the-dark-powder-set-main-01-confirmed-aurora-card-480-official-logo.webp",
    "width": 1254
  },
  "skull-silicone-molds-01-clarity-v2-official-logo.webp": {
    "thumbnail": "skull-silicone-molds-01-card-480-official-logo.webp",
    "width": 1184
  },
  "resin-keychain-silicone-mold-main-01.webp": {
    "thumbnail": "resin-keychain-silicone-mold-main-01-card-480.jpg",
    "width": 1254
  },
  "halloween-silicone-mold-set-main-01-clarity-v2-official-logo.webp": {
    "thumbnail": "halloween-silicone-mold-set-main-01-card-480-official-logo.webp",
    "width": 1254
  },
  "hamster-silicone-mold-main-01-official-logo.webp": {
    "thumbnail": "hamster-silicone-mold-main-01-card-480-official-logo.webp",
    "width": 1254
  },
  "christmas-silicone-ornament-molds-main-01.webp": {
    "thumbnail": "christmas-silicone-ornament-molds-main-01-card-480.jpg",
    "width": 1254
  }
};

function productCardImageAttributes(image) {
  const entry = productCardImages[image];
  if (!entry) return `src="assets/${image}"`;
  const medium = entry.medium ? `assets/${entry.medium} 800w, ` : '';
  return `src="assets/${entry.thumbnail}" srcset="assets/${entry.thumbnail} 480w, ${medium}assets/${image} ${entry.width}w" sizes="(max-width: 600px) 45vw, (max-width: 950px) 30vw, 300px"`;
}

(()=>{if(document.getElementById('arflair-analytics'))return;const tag=document.createElement('script');tag.id='arflair-analytics';tag.async=true;tag.src='/analytics.js?v=20261202-campaign-attribution';document.head.append(tag)})();
const products=[{"slug":"candle-dye-24-color-set", "price": "11.59","name":"24-Color Liquid Candle Dye Set for Candle Making","type":"color","badge":"24 COLORS","image":"candle-dye-main-01-official-logo.jpg","moq":"1 set","size":"24 × 10 mL","qty":"24 colors","sub":"Color jar, pillar and molded candles with liquid wax dye.","use":"ArFlair liquid candle dye for soy wax, paraffin, beeswax and palm wax. Includes 24 colors in 10 mL bottles for jar, pillar and molded candles.","note":"Compare shades in your exact wax blend before scaling up.","tags":["candle dye","liquid candle colorant","soy wax","paraffin","beeswax","palm wax"],"isNewArrival":true},{"slug": "clear-epoxy-resin-kit", "price": "38.79", "moq": "50 sets", "size": "1 kg (A: 500 g; B: 500 g)", "name": "1 kg Clear Epoxy Resin Kit for Jewelry & Keepsakes", "sub": "Cast clear pendants and floral keepsakes. Mix 1:1 by volume.", "type": "art", "image": "epoxy-resin-handled-jugs-v1-brandclean-official-logo-label-art-v1.webp", "badge": "ART & CRAFT", "tags": ["Art casting", "Coasters & decor"], "use": "Discuss your resin jewelry, artwork, coaster and decorative casting projects.", "note": "Confirm the formulation’s mixing ratio, working time, cure conditions and surface finish before use."}, {"slug": "epoxy-resin-1gal-kit", "price": "38.19", "moq": "50 sets", "size": "1 gal size option (confirm fill)", "name": "1 gal Epoxy Resin Kit for Art Coatings", "sub": "Give artwork and decorative panels a glossy epoxy finish.", "type": "art", "image": "epoxy-1gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp", "badge": "1 GAL KIT", "tags": ["Coatings", "Coasters & art"], "use": "Coatings, botanical coasters, jewelry and decorative art.", "note": "Mix 1:1 by volume. Ask for the current technical data sheet to confirm working and cure times for your coating conditions."}, {"slug": "epoxy-resin-2gal-kit", "price": "62.29", "moq": "50 sets", "size": "2 gal (A: 1 gal; B: 1 gal)", "name": "2 gal Epoxy Resin Kit for Batch Casting", "sub": "Cast matching batches of resin coasters and trays with a 1:1 mix.", "type": "art", "image": "epoxy-2gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp", "badge": "2 GAL KIT", "tags": ["Coatings", "Resin art"], "use": "Coatings, coasters, jewelry and decorative casting.", "note": "Mix 1:1 by volume. Working time30–40 minutes; curing time8–24 hours, depending on project conditions."}, {"slug": "deep-pour-epoxy-resin-3gal-kit", "price": "106.49", "isNewArrival": true, "moq": "50 sets", "size": "3 gal (A: 2 × 1 gal; B: 1 gal)", "name": "3 gal Deep Pour Epoxy Resin Kit for River Tables", "sub": "Slow-curing epoxy for river tables and deep wood casts.", "type": "wood", "image": "epoxy-3gal-main-00-purple-v1-brandclean-official-logo-label-art-v1.webp", "badge": "DEEP POUR RESIN", "tags": ["Deep pour", "River tables", "3gal"], "use": "River tables, wood art, dried-flower preservation and thick decorative casting.", "note": "A:B = 2:1 by volume. Mixed viscosity1000cps; working time up to80minutes, depending on project conditions."}, {"slug": "silicone-molds-resin-casting", "moq": "50pcs", "name": "Silicone Molds for Resin Casting", "sub": "Cast coordinated resin coasters, trays and décor.", "type": "molds", "image": "molds.webp", "badge": "MOLD COLLECTION", "tags": ["Coasters & trays", "Shape exploration"], "use": "Explore coaster, tray and decorative mold options for a craft collection.", "note": "Confirm mold dimensions, silicone specification, finished shape and compatibility with your chosen casting material."}, {"slug": "reusable-mold-maker-blue", "price": "21.29", "moq": "100 pcs", "size": "16 oz (454 g)", "name": "16 oz Blue Reusable Mold Maker for Resin Trays & Coasters", "isNewArrival": true, "sub": "Make tray and coaster molds. Remelt the blue material up to 35 times.", "type": "moldmaking", "image": "mold-maker-16oz-main-01-brandclean-official-logo.webp", "badge": "BLUE · 16 OZ", "tags": ["Reusable mold maker", "Remeltable mold making material", "Resin casting", "Blue"], "use": "Create custom molds for resin trays and coasters. Remelt the blue material up to 35 times to make new molds as your designs change.", "note": "Follow the product instructions for heating, forming, cooling and reuse. Confirm compatibility with your intended casting material before production.", "color": "Blue"}, {"slug": "reusable-mold-maker", "price": "21.29", "moq": "100 pcs", "size": "16 oz (454 g)", "name": "16 oz Teal Remeltable Mold Maker for Resin Jewelry", "isNewArrival": true, "sub": "Make molds for pendants and shell charms. No A/B mixing.", "type": "moldmaking", "image": "mold-maker-16oz-teal-main-01-brandclean-official-logo.webp", "badge": "TEAL · 16 OZ", "tags": ["Reusable mold maker", "Remeltable mold making material", "Resin casting", "Teal"], "use": "Make molds for floral pendants, shell charms and small resin jewelry. Microwave the one-part teal material as directed and pour around your master, with no A/B mixing.", "note": "Follow the product instructions for heating, forming, cooling and reuse. Confirm compatibility with your intended casting material before production.", "color": "Teal"}, {"slug": "plaster-casting-powder-1kg-kit", "price": "15.09", "name": "1 kg Plaster Craft Starter Kit", "sub": "Cast small ornaments with white plaster and five colorants.", "moq": "1 set", "size": "1kg kit", "type": "powder", "image": "plaster-1kg-main-01-official-logo.webp", "badge": "1 KG KIT", "tags": ["plaster", "casting powder", "1 kg kit"], "use": "Try new colors and cast small ornaments or trinket dishes. Includes 1 kg of white plaster, five water-based colorants and wooden mixing sticks.", "note": "3:1 powder to water by weight. Demold in about 25–30 minutes."}, {"slug": "plaster-casting-powder-3kg-kit", "price": "25.09", "isNewArrival": true, "name": "3 kg Plaster Decor Casting Kit", "sub": "Batch-cast trays and coasters with five dropper pigments.", "moq": "1 set", "size": "3kg kit", "type": "powder", "image": "plaster-3kg-main-01-official-logo.webp", "badge": "3 KG KIT", "tags": ["plaster", "casting powder", "3 kg kit"], "use": "Cast matching trays and coasters in multiple batches. The kit includes 3 kg of white plaster, five dropper pigments for repeatable color mixes, and a silicone spatula.", "note": "3:1 powder to water by weight. Demold in about 25–30 minutes."}, {"slug": "plaster-casting-powder-5kg-kit", "price": "45.69", "name": "5 kg Plaster Studio Casting Kit", "sub": "Cast larger pieces with 5 kg of white plaster and five tints.", "moq": "1 set", "size": "5kg kit", "type": "powder", "image": "plaster-5kg-main-01-official-logo.webp", "badge": "5 KG KIT", "tags": ["plaster", "casting powder", "5 kg kit"], "use": "Make larger casts or stock up for repeat studio projects. Includes 5 kg of white plaster, five water-based tints and a silicone mixing spatula.", "note": "3:1 powder to water by weight. Demold in about 25–30 minutes."}, {"slug": "uv-resin-250g", "price": "12.29", "name": "Clear UV Resin for Pendants & Charms (250 g)", "moq": "1 set", "size": "250 g", "sub": "Make clear pendants and charms without mixing a hardener.", "type": "uv", "image": "uv-250g-main-01-brandclean-official-logo-label-art-v1.webp", "badge": "250 G", "tags": ["Clear UV resin", "Jewelry making", "Keychains"], "use": "Make botanical pendants, earrings and keychains with 250 g of clear, medium-viscosity UV resin. No resin-and-hardener mixing. A dedicated UV resin lamp is required.", "note": "Dedicated UV resin lamp required.", "isNewArrival": true}, {"slug": "uv-resin-500g", "price": "15.99", "name": "500 g UV Casting Resin for Small Molds", "moq": "1 set", "size": "500 g", "sub": "Fill small molds with clear, 2,000 cP UV resin.", "type": "uv", "image": "uv-500g-main-01-brandclean-official-logo-label-art-v1.webp", "badge": "500 G", "tags": ["Clear UV resin", "Small mold casting", "Jewelry making", "Keychains"], "use": "Cast matching sets of earrings, floral pendants and letter keychains with a 500 g bottle of clear hard-type UV resin. The 2,000 cP formula pours into small molds without mixing a hardener.", "note": "Dedicated UV resin lamp required.", "isNewArrival": true}, {"slug": "uv-resin-1000g", "price": "20.99", "name": "Workshop UV Resin for Batch Casting (1,000 g)", "moq": "1 set", "size": "1000 g", "sub": "Stock up for repeat pours. Cures to up to 85 Shore D.", "type": "uv", "image": "uv-1000g-main-01-brandclean-official-logo-label-art-v1.webp", "badge": "1000 G", "tags": ["Clear UV resin", "Small mold casting", "Jewelry making", "Keychains"], "use": "Stock your workshop for repeat pours of resin jewelry, charms and small castings. This 1000 g clear UV resin has a 2,000 cP viscosity and cures to up to 85 Shore D under a dedicated UV resin lamp.", "note": "Dedicated UV resin lamp required.", "isNewArrival": true}, {"slug":"uv-resin-1000g-twin-pack","name":"1,000 g Clear Hard UV Resin for Jewelry (2 × 500 g)","price":"26.19","moq":"1 set","size":"1,000 g (2 × 500 g)","sub":"Cast clear pendants, earrings and keychains with two 500 g bottles of ready-to-use UV resin.","type":"uv","image":"uv-marble-twin-hero-label-art-v1.webp","badge":"2 × 500 G","description":"ArFlair 1,000 g clear hard UV resin comes in two 500 g bottles for casting pendants, earrings, charms and keychains. Use a dedicated UV resin lamp."}, {"slug": "chameleon-powder-for-resin", "price": "12.09", "moq": "1 set", "size": "3 g / 0.105 oz", "name": "Chameleon Powder for Resin Art, 3 g", "sub": "Add a metallic color shift to resin jewelry and decorative casts.", "type": "color", "image": "chameleon-powder-main-01-official-logo.webp", "badge": "CHAMELEON POWDER", "tags": ["Chameleon powder", "Color-shifting pigment", "Resin art"], "use": "ArFlair Chameleon Powder is a color-shifting pigment powder for resin art. Use it on pendants, earrings, shell charms, bookmarks and decorative castings. The metallic finish changes with viewing angle, lighting and base color. Test a small cast before repeating the finish across a batch.", "note": "Test a small cast under different lighting.", "isNewArrival": true, "cardSize": "3g/0.105oz", "qty": "10 colors"}, {"slug": "chameleon-mica-powder-20-colors", "price": "17.99", "moq": "1 set", "size": "3 g / 0.105 oz per jar", "name": "20-Color Chameleon Mica Powder Set for Epoxy Resin", "sub": "Give resin jewelry a color shift with 20 shimmering mica pigments.", "type": "color", "image": "chameleon-mica-powder-20-colors-main-01-purple-box-brandclean-official-logo.webp", "badge": "ARFLAIR", "tags": ["Chameleon mica powder", "Color-shifting pigment", "Epoxy resin"], "use": "ArFlair’s 20-color chameleon mica powder set includes 20 jars of color-shifting pigment for epoxy resin jewelry and crafts. Each jar contains 3 g; 60 g total.", "note": "20 jars, 3 g each.", "isNewArrival": true, "cardSize": "3g/0.105oz", "qty": "20 colors"}, {"slug": "ocean-wave-epoxy-resin-pigment", "price": "19.29", "moq": "1 set", "size": "4 × 50 mL", "name": "Ocean Wave Epoxy Resin Pigment Set – 4 Colors", "sub": "Create realistic ocean waves and coastal resin art with four coordinated epoxy resin pigments. Ideal for resin coasters, ocean art, and decorative projects.", "type": "color", "image": "ocean-wave-epoxy-resin-pigment-main-01-light-wave-official-logo.webp", "badge": "OCEAN WAVE", "qty": "4 colors", "tags": ["Epoxy resin pigment paste", "Ocean wave resin art", "Resin colorant"], "use": "Shop ArFlair Ocean Wave Epoxy Resin Pigment: four 50 mL bottles in Dark Blue, Sea Blue, Black, and White for resin seascapes, coasters, and coastal art.", "note": "Four 50 mL fine-tip bottles.", "isNewArrival": true}, {"slug": "glow-in-the-dark-powder-set", "price": "14.79", "moq": "1 set", "size": "12 + 3 colors", "name": "Glow-in-the-Dark Pigment Powder Set for Resin", "sub": "Create luminous resin jewelry, dice, and décor with 12 colors plus 3 glow colors.", "type": "color", "image": "glow-in-the-dark-powder-set-main-01-confirmed-aurora-official-logo.webp", "badge": "12 + 3 COLORS", "tags": ["Glow-in-the-dark powder", "Luminous pigment", "Epoxy resin crafts"], "use": "Explore ArFlair glow-in-the-dark pigment powder for epoxy resin crafts. The luminous powder set includes 12 colors plus 3 glow colors for jewelry, dice, and décor.", "note": "12 colors plus 3 glow colors.", "isNewArrival": true, "qty": "12 + 3 colors"}, {"slug": "skull-silicone-molds", "price": "2.79", "name": "3D Skull Silicone Molds for Epoxy Resin", "sub": "Cast detailed 3D resin skulls in three sizes with flexible, reusable silicone molds that peel away after curing.", "size": "3 size options", "type": "molds", "image": "skull-silicone-molds-01-clarity-v2-official-logo.webp", "badge": "3 SIZE OPTIONS", "tags": ["Skull silicone mold", "Epoxy resin casting", "Halloween décor"], "use": "ArFlair 3D skull silicone molds for epoxy resin casting come in three sizes for Halloween décor, gothic ornaments, and DIY resin art.", "note": "Small: 5.8 × 4.0 cm; Medium: 8.4 × 5.8 cm; Large: 11.2 × 7.6 cm", "moq": "50 sets"}, {"slug": "resin-keychain-silicone-mold", "price": "2.49", "name": "Silicone Mold for Resin Keychains and Pendants", "sub": "Cast pressed flower keychains, pendants, and bag charms with flexible silicone and built-in hanging holes.", "moq": "50 sets", "size": "1 mold + hardware", "type": "molds", "image": "resin-keychain-silicone-mold-main-01.webp", "badge": "MULTI-SHAPE MOLD", "tags": ["Resin keychain mold", "Pressed flower resin", "Silicone pendant mold"], "use": "Make pressed flower keychains, pendants, and bag charms with the ArFlair resin keychain silicone mold and gold-tone and silver-tone hardware.", "note": "Includes key rings and jump rings."}, {"slug": "halloween-silicone-mold-set", "price": "4.09", "name": "4-Piece Halloween Silicone Mold Set for Resin", "sub": "Cast a hooded skeleton, cat ghost, cloaked cat, and mummy pumpkin with four reusable silicone molds.", "moq": "50 sets", "size": "4 molds", "type": "molds", "image": "halloween-silicone-mold-set-main-01-clarity-v2-official-logo.webp", "badge": "4 MOLDS", "tags": ["Halloween silicone molds", "Epoxy resin casting molds", "Halloween figurines"], "use": "ArFlair’s 4-piece Halloween silicone mold set makes 3D figures for epoxy resin crafts, plaster décor, candles, and handmade soap.", "note": "4 molds"}, {"slug": "hamster-silicone-mold", "price": "2.19", "name": "6-Cavity Hamster Silicone Mold for Resin and Candles", "sub": "Cast up to six 3D hamsters at a time in a flexible, reusable silicone tray that peels away from set pieces.", "moq": "50 pcs", "size": "6 cavities", "type": "molds", "image": "hamster-silicone-mold-main-01-official-logo.webp", "badge": "6 CAVITIES", "tags": ["Hamster silicone mold", "Candle making mold", "Epoxy resin and plaster casting"], "use": "ArFlair’s 6-cavity hamster silicone mold makes 3D figurines with epoxy resin, candle wax, plaster, soap base, or aroma stone powder.", "note": "6 cavities"}, {"slug": "christmas-silicone-ornament-molds", "price": "3.29", "name": "Christmas Silicone Ornament Molds for Resin", "sub": "Cast Christmas tree decorations and gift tags with two flexible silicone mold sheets and built-in hanging holes.", "moq": "On request", "size": "2 mold sheets", "type": "molds", "image": "christmas-silicone-ornament-molds-main-01.webp", "badge": "2 MOLD SHEETS", "tags": ["Christmas ornament molds", "UV resin molds", "Epoxy resin crafts", "DIY Christmas ornaments"], "use": "ArFlair’s two-piece Christmas silicone ornament mold set works with UV resin and casting epoxy for tree ornaments, gift tags, and holiday keepsakes.", "note": "2 mold sheets"}];
const homeParams=new URLSearchParams(location.search);
let currentFilter=['new','epoxy','art','uv','color','molds','wood','powder','moldmaking'].includes(homeParams.get('category'))?homeParams.get('category'):'all',query=(homeParams.get('q')||'').trim().toLowerCase();
function formattedProductPrice(product) {
  return product.price ? `$${product.price}` : 'On request';
}

function render(){const list=products.filter(p=>((currentFilter==='all'&&(query||!['clear-epoxy-resin-kit','silicone-molds-resin-casting','reusable-mold-maker','plaster-casting-powder-1kg-kit','uv-resin-250g','resin-keychain-silicone-mold','christmas-silicone-ornament-molds'].includes(p.slug)))||(currentFilter==='new'&&p.isNewArrival)||p.type===currentFilter||(currentFilter==='epoxy'&&['art','wood'].includes(p.type)))&&(!query||(p.name+' '+p.sub+' '+p.tags.join(' ')).toLowerCase().includes(query)));document.querySelector('#product-grid').innerHTML=list.length?list.map(p=>`<article class="product"><a class="product-image" href="${p.slug}.html" aria-label="View ${p.name} details"><img ${productCardImageAttributes(p.image)} alt="${p.name}" loading="lazy" width="480" height="480"><span class="tag">${p.badge}</span></a><div class="product-content"><h3><a href="${p.slug}.html">${p.name}</a></h3><p class="product-card-benefit">${p.sub}</p><dl class="product-specs"><div class="product-card-price"><dt>PRICE</dt><dd><strong>${formattedProductPrice(p)}</strong></dd></div><div><dt>MOQ</dt><dd>${p.moq}</dd></div><div><dt>SIZE</dt><dd>${p.cardSize?p.cardSize:p.size?p.size:p.type==='powder'?'1kg / 2kg / 3kg / 4kg / 5kg / 6kg':p.type==='molds'?'Dimensions on request':p.name==='Custom Resin DIY Craft Kits'?'Kit options on request':'Pack sizes on request'}</dd></div>${p.qty?`<div><dt>COLORS</dt><dd>${p.qty}</dd></div>`:''}${p.color?`<div><dt>COLOR</dt><dd>${p.color}</dd></div>`:''}</dl><div class="product-bottom"><a class="quote-product-button" href="quote.html?interest=${encodeURIComponent(p.name)}" aria-label="Quote ${p.name}"><span aria-hidden="true">→</span> Quote This Product</a></div></div></article>`).join(''):`<div class="empty-state"><h3>No matching products yet.</h3><p>Try a different search, or tell us what you have in mind.</p><button class="button primary" id="clear-search">Show all products</button></div>`;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===currentFilter);b.setAttribute('aria-pressed',b.dataset.filter===currentFilter)});const clear=document.querySelector('#clear-search');if(clear)clear.onclick=()=>{query='';currentFilter='all';render()}}
render();
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{currentFilter=b.dataset.filter;query='';render()});
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.category;query='';render()}));
const inquiry=document.querySelector('#inquiry');function openInquiry(interest){const select=inquiry.querySelector('select');if(![...select.options].find(o=>o.value===interest))select.add(new Option(interest,interest));select.value=interest;document.querySelector('#form-status').textContent='';inquiry.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-inquiry]');if(b)openInquiry(b.dataset.inquiry)});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));document.querySelector('#privacy').onclick=()=>document.querySelector('#privacy-dialog').showModal();
const inquiryForm=document.querySelector('#inquiry-form');
inquiryForm.querySelector('.form-intro').textContent='Prepare your project details, then review and send the message to our sales team in WhatsApp.';
inquiryForm.querySelector('button[type="submit"]').textContent='Prepare WhatsApp inquiry →';
function prepareWhatsAppInquiry(e){e.preventDefault();const data=new FormData(e.currentTarget);const brief='Hi ArFlair, I would like to discuss a project.\n\n'+[...data].map(([key,value])=>key.toUpperCase()+': '+String(value).trim()).join('\n')+'\n\nPlease advise on quotation and sample options.';const link=document.createElement('a');link.href='https://api.whatsapp.com/send/?phone=8618022093149&type=phone_number&app_absent=0&lang=en&text='+encodeURIComponent(brief);link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open WhatsApp →';const status=document.querySelector('#form-status');status.replaceChildren('Your message is ready. ',link,' Review it in WhatsApp and tap Send.');}
inquiryForm.addEventListener('submit',prepareWhatsAppInquiry);

// Seasonal carousel controlled by autoplay and touch gestures.
const carousel=document.querySelector('.seasonal-showcase');
const seasonSlides=[...carousel.querySelectorAll('.season-slide')];
let seasonIndex=0,seasonTimer=null,seasonPaused=matchMedia('(prefers-reduced-motion: reduce)').matches,seasonHover=false,seasonFocus=false;
function showSeason(index){seasonIndex=(index+seasonSlides.length)%seasonSlides.length;seasonSlides.forEach((s,i)=>{s.hidden=i!==seasonIndex;s.classList.toggle('is-active',i===seasonIndex)});document.querySelectorAll('[data-hero-slide]').forEach((button,i)=>{button.setAttribute('aria-selected',String(i===seasonIndex));button.classList.toggle('is-active',i===seasonIndex)});}
function syncSeasonTimer(){clearInterval(seasonTimer);seasonTimer=null;if(!seasonPaused&&!seasonHover&&!seasonFocus&&!document.hidden)seasonTimer=setInterval(()=>showSeason(seasonIndex+1),5000);}
function moveSeason(index){showSeason(index);syncSeasonTimer();}
carousel.addEventListener('mouseenter',()=>{seasonHover=true;syncSeasonTimer()});
carousel.addEventListener('mouseleave',()=>{seasonHover=false;syncSeasonTimer()});
carousel.addEventListener('focusin',()=>{seasonFocus=true;syncSeasonTimer()});
carousel.addEventListener('focusout',()=>setTimeout(()=>{seasonFocus=carousel.contains(document.activeElement);syncSeasonTimer()},0));
document.addEventListener('visibilitychange',syncSeasonTimer);
let swipeStart=null;
carousel.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')swipeStart={x:e.clientX,y:e.clientY}});
carousel.addEventListener('pointerup',e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy))moveSeason(seasonIndex+(dx<0?1:-1))});
carousel.addEventListener('pointercancel',()=>{swipeStart=null});
const requestedSeason=homeParams.get('season');showSeason(requestedSeason==='0'?1:requestedSeason==='1'?2:0);syncSeasonTimer();

document.querySelectorAll('[data-hero-slide]').forEach(button=>button.addEventListener('click',()=>moveSeason(Number(button.dataset.heroSlide))));
// Compact header destinations and actions.
const headerSearch=document.querySelector('#product-search-dialog');
document.querySelector('#open-product-search').addEventListener('click',()=>{headerSearch.showModal();document.querySelector('#header-search-input').focus()});
document.querySelector('#header-search-form').addEventListener('submit',e=>{e.preventDefault();query=document.querySelector('#header-search-input').value.trim().toLowerCase();currentFilter='all';render();headerSearch.close();document.querySelector('#collection').scrollIntoView({behavior:'smooth'})});
document.querySelectorAll('[data-nav-dialog]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelector('#'+a.dataset.navDialog+'-dialog').showModal()}));
document.querySelectorAll('[data-guide-inquiry]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#blog-dialog').close();openInquiry(b.dataset.guideInquiry)}));

// Shop categories: pointer, keyboard and touch access.
const shopMenu=document.querySelector('.shop-menu');
let shopOpenedByHover=false;
shopMenu.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!shopMenu.open){shopOpenedByHover=true;shopMenu.open=true}});
shopMenu.querySelector('summary').addEventListener('click',e=>{if(e.detail>0&&shopOpenedByHover){e.preventDefault();shopOpenedByHover=false;shopMenu.open=true}});
shopMenu.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!shopMenu.contains(document.activeElement))shopMenu.open=false});
shopMenu.addEventListener('focusout',()=>setTimeout(()=>{if(!shopMenu.contains(document.activeElement))shopMenu.open=false},0));
shopMenu.addEventListener('keydown',e=>{if(e.key==='Escape'){shopMenu.open=false;shopMenu.querySelector('summary').focus()}});
shopMenu.querySelectorAll('.shop-dropdown a,.shop-dropdown button').forEach(item=>item.addEventListener('click',()=>{shopMenu.open=false}));
document.addEventListener('click',e=>{if(!shopMenu.contains(e.target))shopMenu.open=false});
