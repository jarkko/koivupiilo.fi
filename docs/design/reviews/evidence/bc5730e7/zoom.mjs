// Native Chrome page zoom, driven through its own Appearance setting.
import {createRequire} from 'node:module';
import {mkdtempSync,writeFileSync} from 'node:fs';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/bc5730e7',origin='http://127.0.0.1:4179';
const b=await chromium.launchPersistentContext(mkdtempSync('/tmp/beta-native-zoom-'),{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',viewport:{width:1440,height:900},deviceScaleFactor:1});
const settings=await b.newPage();await settings.goto('chrome://settings/appearance');
const p=await b.newPage();
await b.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
const results=[];
for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){
 await settings.locator('select#zoomLevel').selectOption(zoom);
 for(const lang of ['fi','en'])for(const locale of ['fi-FI','en-GB'])for(const theme of ['light','dark']){
  const cdp=await b.newCDPSession(p);await cdp.send('Emulation.setLocaleOverride',{locale});
  await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
  await p.goto(origin+(lang==='fi'?'/ratametsuri/beta/':'/en/ratametsuri/beta/'));
  await p.evaluate(()=>document.fonts.ready);
  const m=await p.evaluate(()=>({width:innerWidth,dpr:devicePixelRatio,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,bodyFont:getComputedStyle(document.body).fontSize,bad:[...document.querySelectorAll('main h1,main h2,main h3,main p,main kbd')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>({tag:e.tagName,cls:e.className}))}));
  const id=`zoom-${zoom}-${lang}-${locale}-${theme}`;
  if(zoom==='2'||m.overflow||m.bad.length){
   // Native page zoom changes CSS versus physical capture dimensions. Capture the
   // actual surface, without Playwright's full-page CSS-sized clipping rectangle.
   await p.evaluate(()=>scrollTo(0,0));
   const first=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,captureBeyondViewport:false});
   writeFileSync(`${root}/${id}.jpg`,Buffer.from(first.data,'base64'));
   await p.locator('.bp-help').scrollIntoViewIfNeeded();
   const last=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,captureBeyondViewport:false});
   writeFileSync(`${root}/${id}-help.jpg`,Buffer.from(last.data,'base64'));
  }
  results.push({id,zoom:Number(zoom),lang,locale,theme,...m});
  await cdp.detach();
 }
}
await b.close();
writeFileSync(`${root}/zoom-report.json`,JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify({cells:results.length,failures:results.filter(m=>m.overflow||m.bad.length),viewports:[...new Set(results.map(m=>`${m.zoom}:${m.width}:${m.dpr}`))]}));
