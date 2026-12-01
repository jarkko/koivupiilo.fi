// Independent layout-only review; uses the same Chrome/Playwright as design/shoot-ratametsuri-site.mjs.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,existsSync,statSync,rmSync} from 'node:fs';
import {join,extname} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/623301a5',shots='design/shots/ratametsuri-layout-review';
mkdirSync(shots,{recursive:true});
const types={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp'};
const server=createServer((q,r)=>{let p=join('output',decodeURIComponent(q.url.split(/[?#]/)[0]));if(existsSync(p)&&statSync(p).isDirectory())p=join(p,'index.html');if(!existsSync(p)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[extname(p)]||'application/octet-stream'});r.end(readFileSync(p));}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const origin=`http://127.0.0.1:${server.address().port}`;
const routes=['/ratametsuri/','/en/ratametsuri/','/tuotteet/','/en/products/'];
const report={matrix:[],zoom:[],walks:[],errors:[]};
const name=r=>r.replaceAll('/','_').replace(/^_|_$/g,'');
const measure=()=>{const d=document.documentElement;const selectors=['.pill','.lead','.beta h2','.apply','.work li:has(a[href$="/ratametsuri/"])'];return {width:innerWidth,dpr:devicePixelRatio,font:getComputedStyle(d).fontSize,overflow:d.scrollWidth-d.clientWidth,elements:selectors.flatMap(s=>[...document.querySelectorAll(s)].map(e=>{const r=e.getBoundingClientRect();return {selector:s,text:e.textContent.trim().replace(/\s+/g,' '),x:r.x,y:r.y,w:r.width,h:r.height,scrollWidth:e.scrollWidth,clientWidth:e.clientWidth};}))};};
for(const font of [16,24,32]){
 const profile=mkdtempSync('/tmp/ratametsuri-layout-');mkdirSync(join(profile,'Default'));writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const ctx=await chromium.launchPersistentContext(profile,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',viewport:{width:1440,height:900},deviceScaleFactor:1});
 await ctx.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const p=await ctx.newPage();
 for(const route of routes)for(const width of [390,1440])for(const theme of ['light','dark']){
  await p.setViewportSize({width,height:width===390?844:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
  const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setLocaleOverride',{locale:route.startsWith('/en/')?'en-GB':'fi-FI'});await cdp.detach();
  await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const m=await p.evaluate(measure),id=`${name(route)}-${width}-${theme}-font${font}`;report.matrix.push({id,route,width,theme,font,...m});
  if(m.overflow||m.elements.some(e=>e.x<0||e.x+e.w>m.width+1||e.scrollWidth>e.clientWidth+1))report.errors.push(id);
  await p.screenshot({path:`${shots}/${id}.png`,fullPage:true});
 }
 if(font===16){
  // Drive the actual product row and same-place language controls.
  for(const [route,other,label] of [['/tuotteet/','/en/ratametsuri/','In English'],['/en/products/','/ratametsuri/','Suomeksi']]){
   await p.setViewportSize({width:390,height:844});await p.goto(origin+route);await p.getByRole('link',{name:'Ratametsuri',exact:true}).click();const product=p.url();await p.getByRole('link',{name:label,exact:true}).click();report.walks.push({from:route,clicked:'Ratametsuri',product:product.replace(origin,''),languageLabel:label,destination:p.url().replace(origin,''),expected:other});
  }
  const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
  for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){
   await settings.locator('select#zoomLevel').selectOption(zoom);
   for(const route of routes)for(const theme of ['light','dark']){
    await p.setViewportSize({width:1440,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
    const m=await p.evaluate(measure),id=`zoom${zoom}-${name(route)}-${theme}`;report.zoom.push({id,route,theme,zoom:Number(zoom),...m});
    if(m.overflow||m.elements.some(e=>e.x<0||e.x+e.w>m.width+1||e.scrollWidth>e.clientWidth+1))report.errors.push(id);
    if(zoom==='2'){
     const cdp=await ctx.newCDPSession(p);const a=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(`${shots}/${id}-top.png`,Buffer.from(a.data,'base64'));
     await p.locator(route.includes('ratametsuri')?'.beta':'.work li:has(a[href$="/ratametsuri/"])').scrollIntoViewIfNeeded();const b=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(`${shots}/${id}-detail.png`,Buffer.from(b.data,'base64'));await cdp.detach();
    }
   }
  }
 }
 await ctx.close();rmSync(profile,{recursive:true,force:true});
 console.log(JSON.stringify({finishedFont:font,matrix:report.matrix.length,zoom:report.zoom.length,errors:report.errors.length}));
}
writeFileSync(`${root}/layout-report.json`,JSON.stringify(report,null,2)+'\n');
server.closeAllConnections();server.close();
