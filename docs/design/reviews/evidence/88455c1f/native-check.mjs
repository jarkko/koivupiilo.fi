// Adapted from the repository's bc5730e7 native-zoom and default-font review harnesses.
import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/88455c1f',origin='http://127.0.0.1:4183';
const output={nativeZoom:[],actualDefaultFont:[],journeys:[],errors:[]};
const exe='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const measure=()=>{const d=document.documentElement;return {width:innerWidth,dpr:devicePixelRatio,overflow:d.scrollWidth-d.clientWidth,rootFont:getComputedStyle(d).fontSize,bodyFont:getComputedStyle(document.body).fontSize,bad:[...document.querySelectorAll('main h1,main h2,main p')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>({tag:e.tagName,cls:e.className})),header:[...document.querySelectorAll('header a')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {label:e.textContent.trim()||e.getAttribute('aria-label'),x:r.x,y:r.y,w:r.width,h:r.height}})};};
async function setup(font){const profile=mkdtempSync('/tmp/umami-native-review-');mkdirSync(join(profile,'Default'));writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));const c=await chromium.launchPersistentContext(profile,{executablePath:exe,headless:true,viewport:{width:1440,height:900},deviceScaleFactor:1});await c.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());return c;}
for(const font of [16,32]){
 const c=await setup(font),p=await c.newPage();
 for(const route of ['/tietosuoja/','/en/privacy/'])for(const locale of ['fi-FI','en-GB'])for(const theme of ['light','dark'])for(const width of [390,1440]){
  const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setLocaleOverride',{locale});
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
  await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const id=`native-${route.includes('/en/')?'en':'fi'}-${locale}-${theme}-${width}-font${font}`;
  const m=await p.evaluate(measure);output.actualDefaultFont.push({id,route,locale,theme,font,...m});
  if(m.overflow||m.bad.length)output.errors.push({id,measurement:m});
  if(locale===(route.includes('/en/')?'en-GB':'fi-FI')){
   await p.screenshot({path:`${root}/${id}.jpg`,fullPage:true,type:'jpeg',quality:75});
   await p.locator('section.row .prose p').nth(1).scrollIntoViewIfNeeded();
   await p.screenshot({path:`${root}/${id}-paragraph.jpg`,type:'jpeg',quality:82});
  }
  await cdp.detach();
 }
 if(font===16){
  const settings=await c.newPage();await settings.goto('chrome://settings/appearance');
  for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){
   await settings.locator('select#zoomLevel').selectOption(zoom);
   for(const route of ['/tietosuoja/','/en/privacy/'])for(const theme of ['light','dark']){
    await p.setViewportSize({width:1440,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
    const m=await p.evaluate(measure);const id=`native-zoom-${zoom}-${route.includes('/en/')?'en':'fi'}-${theme}`;output.nativeZoom.push({id,route,theme,zoom:Number(zoom),...m});
    if(m.overflow||m.bad.length)output.errors.push({id,measurement:m});
    if(zoom==='2'){
     const cdp=await c.newCDPSession(p);const snap=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,captureBeyondViewport:false});writeFileSync(`${root}/${id}.jpg`,Buffer.from(snap.data,'base64'));await p.locator('section.row .prose p').nth(1).scrollIntoViewIfNeeded();const para=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,captureBeyondViewport:false});writeFileSync(`${root}/${id}-paragraph.jpg`,Buffer.from(para.data,'base64'));await cdp.detach();
    }
   }
  }
 }
 await c.close();
 console.log(JSON.stringify({finishedFont:font,cases:output.actualDefaultFont.length,zoomCases:output.nativeZoom.length,errors:output.errors.length}));
}
writeFileSync(`${root}/native-report.json`,JSON.stringify(output,null,2)+'\n');
