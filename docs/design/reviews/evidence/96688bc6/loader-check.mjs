// Isolated host routing serves exact built bytes and intercepts every counter request.
// No production page request, analytics event or resource mutation is made.
import {createRequire} from 'node:module';
import {readFileSync,existsSync,statSync,writeFileSync} from 'node:fs';
import {resolve,extname} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out='docs/design/reviews/evidence/96688bc6';
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/'];
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon'};
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const report={nonProduction:[],production:[],repeatedFormerFailure:[],errors:[]};
async function context(host){
 const ctx=await b.newContext({viewport:{width:1440,height:900},locale:'fi-FI',colorScheme:'dark',reducedMotion:'reduce'}),attempts=[];
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url());
  if(u.hostname==='umami.monitoring.koivupiilo.fi'){attempts.push({url:u.href,method:r.request().method()});return r.fulfill({status:200,contentType:'text/javascript',body:'/* isolated counter response: no tracking code */'});}
  if(u.hostname!==host)return r.abort();
  let file=resolve('output','.'+decodeURIComponent(u.pathname));
  if(!file.startsWith(resolve('output')+'/')&&file!==resolve('output'))return r.abort();
  if(existsSync(file)&&statSync(file).isDirectory())file+='/index.html';
  if(!existsSync(file))return r.fulfill({status:404,body:'Not found'});
  return r.fulfill({status:200,contentType:mime[extname(file)]||'application/octet-stream',body:readFileSync(file)});
 });return {ctx,attempts};
}
async function measure(p){return p.evaluate(()=>{const d=document.documentElement;return {host:location.hostname,route:location.pathname,width:innerWidth,theme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',overflow:d.scrollWidth-d.clientWidth,title:document.title,bodyFont:getComputedStyle(document.body).fontSize,loaders:[...document.querySelectorAll('script')].filter(e=>e.textContent.includes('location.hostname!==')).length,counters:[...document.querySelectorAll('script[src*="umami.monitoring"]')].map(e=>({src:e.src,id:e.dataset.websiteId,domains:e.dataset.domains,cfasync:e.dataset.cfasync,defer:e.defer,visible:e.getClientRects().length})),geometry:[...document.querySelectorAll('header,main,main h1,main h2,main p,main a,footer')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,text:e.textContent.trim().slice(0,40),x:r.x,y:r.y,w:r.width,h:r.height}})};});}
const geometry=new Map();
for(const host of ['127.0.0.1','preview.koivupiilo.fi','site.localhost','www.koivupiilo.fi','koivupiilo.fi']){
 const {ctx,attempts}=await context(host),p=await ctx.newPage();
 const cases=host==='koivupiilo.fi'?['/tietosuoja/','/en/privacy/','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/']:routes;
 for(const route of cases){
  const start=Date.now(),count=attempts.length;await p.goto('https://'+host+route,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  const row={...await measure(p),elapsedMs:Date.now()-start,requests:attempts.slice(count)};
  if(host==='koivupiilo.fi'){
   const expected=route.endsWith('/ratametsuri/')?2:1;
   row.expectedCounters=expected;row.sameGeometryAsLocal=JSON.stringify(row.geometry)===JSON.stringify(geometry.get(route));
   const expectedIds=expected===2?['eb3b8ad3-01d7-4084-a64e-1af9d3a64eb2','ef890bbf-00ce-42a4-bb7b-0d0adbedc9a7']:['ef890bbf-00ce-42a4-bb7b-0d0adbedc9a7'];
   row.expectedIds=expectedIds;
   if(row.counters.length!==expected||JSON.stringify(row.counters.map(e=>e.id))!==JSON.stringify(expectedIds)||!row.sameGeometryAsLocal||row.counters.some(e=>!e.defer||e.visible||e.cfasync!=='false'||e.domains!==(e.id===expectedIds.at(-1)?'koivupiilo.fi':'koivupiilo.fi,join.koivupiilo.fi')))report.errors.push({host,route,reason:'production contract or geometry'});
   report.production.push(row);
  }else{
   if(host==='127.0.0.1')geometry.set(route,row.geometry);
   if(row.counters.length||row.requests.length||row.overflow)report.errors.push({host,route,reason:'non-production counter request/overflow'});
   report.nonProduction.push(row);
  }
 }
 if(host==='site.localhost')for(let i=1;i<=3;i++){
  const count=attempts.length,start=Date.now();await p.goto('https://site.localhost/en/ratametsuri/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);const row={repeat:i,...await measure(p),elapsedMs:Date.now()-start,requests:attempts.slice(count)};report.repeatedFormerFailure.push(row);
  if(row.requests.length||row.counters.length||row.elapsedMs>=15000)report.errors.push({repeat:i,reason:'former failure reproduced'});
 }
 await ctx.close();console.log(JSON.stringify({host,complete:cases.length}));
}
await b.close();writeFileSync(`${out}/loader-report.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({nonProduction:report.nonProduction.length,production:report.production.length,repeats:report.repeatedFormerFailure.length,errors:report.errors}));
if(report.errors.length)process.exitCode=1;
