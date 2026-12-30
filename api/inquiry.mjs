import { put } from '@vercel/blob';
import { createHash } from 'node:crypto';

import { waitUntil } from '@vercel/functions';
import nodemailer from 'nodemailer';

const sales = 'sales@arflairresin.com';
async function notifySales(id, createdAt, record) {
  const path = 'notifications/'+id+'.json';
  const options = {access:'private',addRandomSuffix:false,contentType:'application/json'};
  const status = (state,allowOverwrite) => put(path,JSON.stringify({state,id,updatedAt:new Date().toISOString()}),{...options,allowOverwrite});
  // Reserve one notification per request, even if the buyer retries.
  try { await status('sending',false); }
  catch(e) {
    console.warn('Notification not reserved',id,e.name);
    return;
  }
  const host = process.env.ZOHO_SMTP_HOST === 'smtppro.zoho.com' ? 'smtppro.zoho.com' : 'smtp.zoho.com';
  const transport = nodemailer.createTransport({
    host, port:465, secure:true, auth:{user:sales,pass:process.env.ZOHO_APP_PASSWORD.replace(/\s/g,'')},
    connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000,
    disableFileAccess:true,disableUrlAccess:true
  });
  let state='failed';
  try {
    const info = await transport.sendMail({
      from:{name:'ArFlair Website',address:sales},to:sales,
      envelope:{from:sales,to:[sales]},
      replyTo:{address:record.email},
      subject:'[ArFlair] New inquiry #'+id.slice(0,10),
      text:['Website inquiry #'+id,createdAt,'Buyer-provided details', ...Object.entries(record).map(([k,v])=>k+': '+v)].join('\n\n')
    });
    if (info.accepted.includes(sales)) state='accepted';
    console.info('Inquiry notification',id,state);
  } catch(e) {
    console.error('Notification failed',id,e.code,e.responseCode);
  } finally { transport.close(); }
  await status(state,true);
}

const forms = new Set(['home-quote-form', 'quote-request-form', 'inquiry-form', 'product-quote-form']);
const optional = ['company','phone','country','quantity','projecttype','packaging','stage','destination','timeline','reference','confidentiality','size','source'];
const counts = new Map();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({saved:false});
  if (req.method !== 'POST') return fail(405);
  if (!['https://www.arflairresin.com','https://arflairresin.com'].includes(req.headers.origin)) return fail(403);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  const b = req.body;
  if (!b || !forms.has(b.form) || b.website || !/^[a-f0-9-]{36}$/.test(b.requestId || '')) return fail(400);
  if (Buffer.byteLength(JSON.stringify(b)) > 24000) return fail(413);
  const clean = key => typeof b[key] === 'string' ? b[key].trim() : '';
  const name = clean('name'), email = clean('email'), product = clean('product'), message = clean('message');
  if (!name || name.length>120 || !product || product.length>250 || !message || message.length>5000 ||
      /[<>,;:"\\()\[\]\x00-\x1F]/.test(email) || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(422);
  const record = {form:b.form, name,email,product,message};
  for (const key of optional) {
    if (clean(key).length>1000) return fail(422);
    if (clean(key)) record[key] = clean(key);
  }
  const ip = req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown';
  const now = Date.now();
  if (counts.size>5000) counts.clear();
  let counter = counts.get(ip);
  if (!counter || counter.until<now) counts.set(ip,counter={until:now+60000,n:0});
  if (++counter.n>10) return fail(429);
  const id = createHash('sha256').update(JSON.stringify([b.requestId,record])).digest('hex').slice(0,24);
  const createdAt = new Date(now).toISOString();
  try {
    await put('inquiries/'+createdAt.slice(0,10)+'/'+id+'.json',JSON.stringify({createdAt,id,...record},null,2),{
      access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'
    });
    if (process.env.ZOHO_APP_PASSWORD && process.env.VERCEL_ENV === 'production') {
      waitUntil(notifySales(id,createdAt,record).catch(e=>console.error('Notification error',id,e.name)));
    }
    return res.status(201).json({saved:true,id});
  } catch (e) {
    console.error('Inquiry storage failed',e.name);
    return fail(503);
  }
}
