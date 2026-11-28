// Independent layout/UX review. Run from the repository root after a production build.
// The project author's screenshot script establishes this local Playwright installation.
import {createRequire} from 'node:module';
import {mkdirSync, writeFileSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/7ad3e7fd';
const origin='http://127.0.0.1:4179';
const mode=process.argv[2] || 'soon';
const ready=mode==='ready';
mkdirSync(root,{recursive:true});
const report={mode,engine:'Google Chrome',cells:[],journeys:[],errors:[]};
const exe='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const route=lang=>lang==='fi'?'/ratametsuri/beta/':'/en/ratametsuri/beta/';
const box=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}};
async function measure(p){return p.evaluate(()=>{
  const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}};
  const d=document.documentElement;
  const nodes=[...document.querySelectorAll('main p,main h1,main h2,main h3,main kbd')];
  const bad=nodes.filter(e=>{const r=e.getBoundingClientRect();return r.x < -1 || r.right > innerWidth+1 || e.scrollWidth>e.clientWidth+1}).map(e=>({tag:e.tagName,cls:e.className,rect:rect(e),scroll:e.scrollWidth,client:e.clientWidth}));
  return {width:innerWidth,height:innerHeight,documentHeight:d.scrollHeight,overflow:d.scrollWidth-d.clientWidth,
    lang:d.lang,locale:navigator.language,theme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',
    bodyFont:getComputedStyle(document.body).fontSize,headingFont:getComputedStyle(document.querySelector('h1')).fontSize,
    robots:document.querySelector('meta[name=robots]')?.content,ready:d.hasAttribute('data-beta-links-ready'),
    soon:!!document.querySelector('.bp-soon'),install:[...document.querySelectorAll('.bp-install a')].map(a=>a.href),
    links:[...document.links].map(a=>({label:a.textContent.trim(),href:a.getAttribute('href'),...rect(a)})),
    installRow:document.querySelector('.bp-links')?rect(document.querySelector('.bp-links')):null,installButton:document.querySelector('.bp-install a')?rect(document.querySelector('.bp-install a')):null,intro:rect(document.querySelector('.bp-intro')),installCard:rect(document.querySelector('.bp-install')),
    help:rect(document.querySelector('.bp-help')),steps:[...document.querySelectorAll('.feature')].map(rect),
    finish:rect(document.querySelector('.rail-end')),bad};
});}
for(const font of [16,32]){
 const profile=mkdtempSync(join(tmpdir(),'beta-ux-profile-'));
 mkdirSync(join(profile,'Default'));
 writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const ctx=await chromium.launchPersistentContext(profile,{executablePath:exe,headless:true,viewport:{width:1440,height:900},deviceScaleFactor:1});
 await ctx.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const p=await ctx.newPage();
 p.on('pageerror',e=>report.errors.push(e.message));
 for(const lang of ['fi','en'])for(const locale of ['fi-FI','en-GB'])for(const theme of ['light','dark'])for(const [w,h] of font===16?[[390,844],[1440,900],[768,1024],[320,800]]:[[390,844],[1440,900]]){
  const cdp=await ctx.newCDPSession(p);
  await cdp.send('Emulation.setLocaleOverride',{locale});
  // Accept-Language and navigator language, separate from the page language.
  await cdp.send('Emulation.setUserAgentOverride',{userAgent:await p.evaluate(()=>navigator.userAgent),acceptLanguage:locale,platform:'MacIntel'});
  await p.setViewportSize({width:w,height:h});
  await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
  await p.goto(origin+route(lang),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  const name=`${mode}-${lang}-${w}-${theme}-${locale}-font${font}`;
  const m=await measure(p);
  m.id=name;m.fontDefault=font;
  await p.screenshot({path:`${root}/${name}.jpg`,fullPage:true,type:'jpeg',quality:78});
  report.cells.push(m);
  if(m.overflow>0||m.bad.length||m.robots!=='noindex'||m.ready!==ready||m.soon===ready||m.install.length!==(ready?1:0))report.errors.push({id:name,problem:m});
  await cdp.detach();
 }
 if(font===16 || ready){
  for(const lang of ['fi','en'])for(const w of [390,1440])for(const theme of ['light','dark']){
   await p.setViewportSize({width:w,height:w===390?844:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'no-preference'});
   await p.goto(origin+route(lang),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
   const id=`${mode}-${lang}-${w}-${theme}-font${font}`;
   const j={id,fontDefault:font,focus:[]};
   for(let i=0;i<(ready?5:4);i++){
    await p.keyboard.press('Tab');
    const f=await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect(),s=getComputedStyle(a);return {tag:a.tagName,label:a.textContent.trim(),href:a.getAttribute('href'),focus:a.matches(':focus'),visible:a.matches(':focus-visible'),outline:s.outline,top:r.top,bottom:r.bottom,scrollY,view:innerHeight}});
    j.focus.push(f);
    if(f.tag!=='A'||!f.visible||f.top<0||f.bottom>f.view)report.errors.push({id,focus:f});
    if(i===0||i===(ready?2:2))await p.screenshot({path:`${root}/${id}-focus${i}.jpg`,type:'jpeg',quality:82});
   }
   await p.goto(origin+route(lang),{waitUntil:'networkidle'});await p.keyboard.press('Tab');await p.keyboard.press('Enter');
   j.skip=await p.evaluate(()=>({hash:location.hash,id:document.activeElement.id}));
   if(j.skip.id!=='main')report.errors.push({id,skip:j.skip});
   await p.goto(origin+route(lang),{waitUntil:'networkidle'});
   await p.screenshot({path:`${root}/${id}-switch-before.jpg`,type:'jpeg',quality:78});
   await p.locator('a.lang').click();
   await p.waitForTimeout(300);
   await p.screenshot({path:`${root}/${id}-switch-300ms.jpg`,type:'jpeg',quality:78});
   await p.evaluate(()=>document.fonts.ready);
   await p.screenshot({path:`${root}/${id}-switch-after.jpg`,type:'jpeg',quality:78});
   j.switchedTo=new URL(p.url()).pathname;
   if(j.switchedTo!==route(lang==='fi'?'en':'fi'))report.errors.push({id,language:j.switchedTo});
   await p.goBack();j.backTo=new URL(p.url()).pathname;
   const mail=p.locator('a[href^="mailto:"]');
   j.mail=await mail.getAttribute('href');
   // Test activation while preventing an OS mail application from opening or sending.
   await mail.evaluate(a=>a.addEventListener('click',e=>{e.preventDefault();document.documentElement.dataset.reviewMailActivated=a.href},{once:true}));
   await mail.focus();await p.keyboard.press('Enter');
   j.mailActivated=await p.evaluate(()=>document.documentElement.dataset.reviewMailActivated);
   if(j.mailActivated!==j.mail||!j.mail.includes('?subject='))report.errors.push({id,mail:j.mail});
   if(ready){
    const link=p.locator('.bp-install a');await link.focus();
    await p.screenshot({path:`${root}/${id}-install-focus.jpg`,type:'jpeg',quality:82});
    // Observe the real link activation without downloading or visiting an external server.
    await link.evaluate(a=>a.addEventListener('click',e=>{e.preventDefault();document.documentElement.dataset.reviewInstallActivated=a.href},{once:true}));
    await p.keyboard.press('Enter');j.installDestination=await p.evaluate(()=>document.documentElement.dataset.reviewInstallActivated);
    j.installReturn=new URL(p.url()).pathname;
    if(j.installDestination!=='https://example.test/ratametsuri-review.dmg')report.errors.push({id,install:j.installDestination});
   }
   report.journeys.push(j);
  }
  if(!ready)for(const lang of ['fi','en'])for(const w of [390,1440])for(const theme of ['light','dark']){
   await p.setViewportSize({width:w,height:w===390?844:900});await p.emulateMedia({colorScheme:theme});
   await p.goto(origin+(lang==='fi'?'/ratametsuri/':'/en/ratametsuri/'));await p.evaluate(()=>document.fonts.ready);
   await p.screenshot({path:`${root}/product-${lang}-${w}-${theme}.jpg`,type:'jpeg',quality:78});
  }
 }
 await ctx.close();
}
writeFileSync(`${root}/${mode}-report.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({mode,cells:report.cells.length,journeys:report.journeys.length,errors:report.errors.length,details:report.errors.slice(0,3)}));
