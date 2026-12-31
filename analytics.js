(()=>{
  if(window.arflairAnalyticsReady)return;
  window.arflairAnalyticsReady=true;
  const measurementId='G-WD5BTEHC5Y';
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  function cleanUrl(value){
    try{const parsed=new URL(value,location.href);return parsed.origin+parsed.pathname}catch{return ''}
  }
  const pageLocation=cleanUrl(location.href);
  const params=new URLSearchParams(location.search);
  const trafficMedium=new Map([
    ['youtube','organic_social'],
    ['pinterest','organic_social'],
    ['instagram','organic_social'],
    ['outreach','email']
  ]);
  const promotionByPath=new Map([
    ['/journal/river-table-resin-guide.html','river_table_epoxy'],
    ['/journal/wholesale-plaster-casting-powder.html','plaster_mix_ratio'],
    ['/journal/casting-powder-project-planning.html','plaster_batch_calculator'],
    ['/collection-colors-pigments.html','wholesale_craft_pigments'],
    ['/collection-uv-resin.html','wholesale_uv_resin'],
    ['/collection-silicone-molds.html','wholesale_silicone_molds']
  ]);
  const campaignSource=params.get('utm_source');
  const campaignMedium=trafficMedium.get(campaignSource);
  const campaignName=promotionByPath.get(location.pathname);
  const campaign=campaignMedium&&campaignName&&
    params.get('utm_medium')===campaignMedium&&params.get('utm_campaign')===campaignName
    ?{campaign_source:campaignSource,campaign_medium:campaignMedium,campaign_name:campaignName}
    :{};
  const referrer=document.referrer?cleanUrl(document.referrer):'';
  const referrerOrigin=referrer?new URL(referrer).origin:'';
  const aiReferrers=new Map([
    ['https://chatgpt.com','chatgpt.com'],
    ['https://chat.openai.com','chatgpt.com'],
    ['https://www.perplexity.ai','perplexity.ai'],
    ['https://perplexity.ai','perplexity.ai'],
    ['https://copilot.microsoft.com','copilot.microsoft.com'],
    ['https://gemini.google.com','gemini.google.com']
  ]);
  const aiSource=aiReferrers.get(referrerOrigin)||(campaignSource==='chatgpt.com'?'chatgpt.com':'');
  const navigation=performance.getEntriesByType('navigation')[0];
  const aiArrival=aiSource&&!campaign.campaign_source&&(!navigation||navigation.type==='navigate');
  const aiCampaign=aiArrival?{campaign_source:aiSource,campaign_medium:'referral'}:{};
  window.gtag('js',new Date());
  window.gtag('config',measurementId,{
    page_location:pageLocation,
    ...campaign,
    ...aiCampaign,
    page_referrer:aiReferrers.has(referrerOrigin)?referrerOrigin:referrer,
    allow_google_signals:false,
    allow_ad_personalization_signals:false
  });
  const tag=document.createElement('script');
  tag.async=true;
  tag.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
  document.head.append(tag);
  function track(name,parameters={}){
    window.gtag('event',name,{send_to:measurementId,page_location:pageLocation,...parameters});
  }
  if(aiArrival)track('ai_referral',{ai_source:aiSource});
  document.addEventListener('resin-estimated', event => {
    track('resin_estimate_use', {product_line:'epoxy_resin', estimate_type:event.detail === 'coat' ? 'coating' : 'casting'});
  });
  document.addEventListener('uv-trial-print', () => {
    track('uv_trial_print_request',{product_line:'uv_resin'});
  });
  document.addEventListener('mica-print-request', () => {
    track('mica_print_request',{product_line:'resin_pigments'});
  });
  document.addEventListener('plaster-print-request', () => {
    track('plaster_print_request',{product_line:'plaster_casting_powder'});
  });
  document.addEventListener('plaster-batch-calculated',()=>{
    track('plaster_batch_calculate',{product_line:'plaster_casting_powder'});
  });
  const quoteSources=[
    {quote_source:'deep_pour_3gal',product_line:'epoxy_resin',path:'/deep-pour-epoxy-resin-3gal-kit.html'},
    {quote_source:'plaster_5kg',product_line:'plaster_casting_powder',path:'/plaster-casting-powder-5kg-kit.html'},
    {quote_source:'epoxy_collection',product_line:'epoxy_resin',path:'/collection-epoxy-resin.html'},
    {quote_source:'casting_collection',product_line:'epoxy_resin',path:'/collection-casting-resin.html'},
    {quote_source:'epoxy_art_1gal',product_line:'epoxy_resin',path:'/epoxy-resin-1gal-kit.html'},
    {quote_source:'chameleon_mica_guide',product_line:'resin_pigments',path:'/journal/chameleon-mica-powder-for-epoxy-resin.html'},
    {quote_source:'plaster_bubble_guide',product_line:'plaster_casting_powder',path:'/journal/reduce-air-bubbles-in-plaster-casting.html'},
    {quote_source:'uv_cure_guide',product_line:'uv_resin',path:'/journal/uv-resin-curing-troubleshooting.html'},
    {quote_source:'cloudy_epoxy_mold_guide',product_line:'silicone_molds',path:'/journal/cloudy-epoxy-resin-after-demolding.html'},
    {quote_source:'epoxy_fisheyes_guide',product_line:'epoxy_resin',path:'/journal/epoxy-fisheyes-and-craters.html'},
    {quote_source:'glow_powder_epoxy_guide',product_line:'resin_pigments',path:'/journal/glow-powder-in-epoxy-resin.html'},
    {quote_source:'remeltable_mold_epoxy_guide',product_line:'silicone_mold_making',path:'/journal/remeltable-mold-maker-for-epoxy.html'},
    {quote_source:'ocean_wave_lacing_guide',product_line:'resin_pigments',path:'/journal/ocean-wave-epoxy-white-lacing.html'},
    {quote_source:'resin_bookmark_bending_guide',product_line:'silicone_molds',path:'/journal/why-resin-bookmarks-bend.html'},
    {quote_source:'pressed_flower_casting_guide',product_line:'epoxy_resin',path:'/journal/dried-flower-casting.html'},
    {quote_source:'epoxy_crystallization_guide',product_line:'epoxy_resin',path:'/journal/epoxy-resin-crystallization-in-bottle.html'},
    {quote_source:'soy_wax_frosting_guide',product_line:'candle_dye',path:'/journal/soy-wax-frosting-colored-candles.html'},
    {quote_source:'layered_candle_dye_bleeding_guide',product_line:'candle_dye',path:'/journal/candle-dye-bleeding-in-layered-candles.html'},
    {quote_source:'plaster_water_marks_guide',product_line:'plaster_casting_powder',path:'/journal/water-marks-on-plaster-trays-and-coasters.html'},
    {quote_source:'clear_epoxy_yellowing_guide',product_line:'epoxy_resin',path:'/journal/why-clear-epoxy-resin-turns-yellow.html'},
    {quote_source:'silicone_mold_sticking_guide',product_line:'silicone_molds',path:'/journal/epoxy-resin-sticking-to-silicone-mold.html'},
    {quote_source:'epoxy_river_guide',product_line:'epoxy_resin',path:'/journal/river-table-resin-guide.html'},
    {quote_source:'plaster_collection',product_line:'plaster_casting_powder',path:'/collection-resin-casting-powder.html'},
    {quote_source:'plaster_guide',product_line:'plaster_casting_powder',path:'/journal/wholesale-plaster-casting-powder.html'},
    {quote_source:'plaster_calculator',product_line:'plaster_casting_powder',path:'/journal/casting-powder-project-planning.html'},
    {quote_source:'candle_dye_collection',product_line:'candle_dye',path:'/collection-candle-dye.html'},
    {quote_source:'new_arrivals_collection',product_line:'new_arrivals',path:'/collection-new-arrivals.html'},
    {quote_source:'pigments_sourcing_guide',product_line:'resin_pigments',path:'/collection-colors-pigments.html'},
    {quote_source:'uv_250g',product_line:'uv_resin',path:'/uv-resin-250g.html'},
    {quote_source:'uv_sourcing_guide',product_line:'uv_resin',path:'/collection-uv-resin.html'},
    {quote_source:'silicone_mold_sourcing_guide',product_line:'silicone_molds',path:'/collection-silicone-molds.html'},
    {quote_source:'candle_dye_product',product_line:'candle_dye',path:'/candle-dye-24-color-set.html'}
  ];
  function quoteAttribution(url,from){
    if(url.pathname!=='/quote.html')return {};
    const source=url.searchParams.get('quote_source');
    const referrer=from?new URL(from):null;
    const referrerPath=referrer?.origin===location.origin?referrer.pathname:'';
    const match=quoteSources.find(entry=>entry.quote_source===source)||
      quoteSources.find(entry=>entry.path===referrerPath);
    if(!match)return {};
    const brief=url.searchParams.get('brief');
    const expectedBrief={epoxy_collection:'mixed100',silicone_mold_sourcing_guide:'mold20',pigments_sourcing_guide:'mica60'}[match.quote_source];
    return {
      quote_source:match.quote_source,
      ...(brief && brief===expectedBrief?{quote_example:brief}:{}),
      product_line:match.product_line,
      ...(url.searchParams.get('inquiry')==='sample'?{inquiry_kind:'sample'}:{})
    };
  }
  const attribution=quoteAttribution(new URL(location.href),document.referrer);
  if(attribution.quote_source&&(!navigation||navigation.type==='navigate')){
    track('quote_arrival',attribution);
  }
  const formIds=new Set(['home-quote-form','product-quote-form','quote-request-form','inquiry-form']);
  const startedForms=new WeakSet();
  document.addEventListener('input',event=>{
    const form=event.target.form;
    if(!form||!formIds.has(form.id)||startedForms.has(form))return;
    startedForms.add(form);
    track('inquiry_start',{form_id:form.id,...attribution});
  });
  document.addEventListener('inquiry-saved',event=>{
    if(formIds.has(event.detail))track('generate_lead',{form_id:event.detail,...attribution});
  });
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(link){
      let target;
      try{target=new URL(link.href,location.href)}catch{return}
      const placement=link.closest('#product-quote-preview,#quote-ready,#home-quote-ready,#form-status')?'inquiry_preview':link.closest('header')?'header':link.closest('footer')?'footer':link.classList.contains('arflair-float')?'floating':'content';
      if((target.protocol==='https:'||target.protocol==='http:')&&['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(target.hostname)){
        track('whatsapp_click',{placement,...(placement==='inquiry_preview'?attribution:{})});
      }else if(target.protocol==='mailto:'){
        track('email_click',{placement,...(placement==='inquiry_preview'?attribution:{})});
      }else if(target.origin===location.origin&&target.pathname==='/quote.html'){
        track('quote_click',{placement,...quoteAttribution(target,location.href)});
      }
      return;
    }
    if(event.target.closest('[data-inquiry]'))track('inquiry_open');
  },true);
  if(document.querySelector('.product-hero-title')){
    track('product_view',{product_slug:location.pathname.split('/').pop().replace(/\.html$/,'')});
  }
})();
