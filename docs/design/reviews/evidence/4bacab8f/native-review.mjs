// Native Chrome preferences supplement Orca, which has no default-font-size command.
import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname, origin='http://127.0.0.1:4193';
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/'];
const priorCSS='.link{flex-wrap:nowrap;gap:var(--sp-2)} .facts{grid-template-columns:repeat(auto-fit,minmax(max(var(--fact-min),40%),1fr))} @media(min-width:62rem){.facts{grid-template-columns:repeat(auto-fit,minmax(var(--fact-min),max-content))}}';
const report={source:'3a9c90974996865baff4d5fbee1e7c3dfd2aa5dd',matrix:[],defaultComparison:[],zoom:[],keyboard:[],transitions:[]};
const measure=()=>{const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};return {route:location.pathname,width:innerWidth,font:getComputedStyle(document.documentElement).fontSize,scheme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',overflow:document.documentElement.scrollWidth-innerWidth,height:document.documentElement.scrollHeight,facts:[...document.querySelectorAll('.facts')].map(e=>({rect:rect(e),columns:getComputedStyle(e).gridTemplateColumns,cells:[...e.children].map(rect)})),links:[...document.querySelectorAll('.link')].map(e=>({label:e.textContent.trim(),href:e.getAttribute('href'),rect:rect(e),target:e.getBoundingClientRect().width>=44&&e.getBoundingClientRect().height>=44,after:getComputedStyle(e,'::after').content})),geometry:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().width).map(e=>({tag:e.tagName,rect:rect(e)}))};};
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr15-native-');mkdirSync(join(profile,'Default'));
 writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:1440,height:900},deviceScaleFactor:1});
 await c.route('**/*',r=>r.request().url().startsWith(origin)||r.request().url().startsWith('data:')?r.continue():r.abort());
 const p=await c.newPage();
 for(const route of routes)for(const width of [320,390,1440])for(const theme of ['light','dark']){
  await p.setViewportSize({width,height:width===1440?900:844});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
  await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const id=`${route==='/'?'fi':route==='/en/'?'en':route.replaceAll('/','_').replace('.html','')}-${width}-${theme}-font${font}`;
  const m=await p.evaluate(measure);const home=['/','/en/'].includes(route);
  let current;
  if(home||font===16)current=await p.screenshot({...(home?{path:out+id+'.png'}:{}),fullPage:true});
  const record={id,...m};delete record.geometry;if(home)record.screenshot=id+'.png';
  const override=await p.addStyleTag({content:priorCSS});const prior=await p.evaluate(measure);
  record.priorOverflow=prior.overflow;
  if(font===16){const before=await p.screenshot({fullPage:true});report.defaultComparison.push({id,pixelsIdentical:current.equals(before),geometryIdentical:JSON.stringify(m.geometry)===JSON.stringify(prior.geometry),currentHeight:m.height,priorHeight:prior.height,links:m.links});}
  await override.evaluate(e=>e.remove());
  if(!home&&font===32&&width===320&&['/studio/','/valmennus/','/en/studio/','/en/coaching/','/404.html'].includes(route))await p.screenshot({path:out+id+'.png',fullPage:true});
  report.matrix.push(record);
 }
 if(font===16){
  await p.setViewportSize({width:1440,height:900});const settings=await c.newPage();await settings.goto('chrome://settings/appearance');
  for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){
   await settings.locator('select#zoomLevel').selectOption(zoom);
   for(const route of ['/','/en/','/studio/','/en/studio/','/valmennus/','/en/coaching/','/404.html'])for(const theme of ['light','dark']){
    await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);const m=await p.evaluate(measure);delete m.geometry;report.zoom.push({zoom:Number(zoom),...m});
    if(zoom==='2'&&['/','/en/'].includes(route))await p.screenshot({path:out+`zoom200-${route==='/'?'fi':'en'}-${theme}.png`,fullPage:true});
   }
  }
  await settings.locator('select#zoomLevel').selectOption('1');await settings.close();
 }
 for(const theme of ['light','dark'])for(const route of ['/','/en/']){
  await p.setViewportSize({width:320,height:844});await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const a=p.locator('.link').nth(2);for(let i=0;i<30;i++){await p.keyboard.press('Tab');if(await a.evaluate(e=>e===document.activeElement))break;}
  const state=await a.evaluate(e=>({focused:e===document.activeElement,visible:e.matches(':focus-visible'),outline:getComputedStyle(e).outline,rect:[e.getBoundingClientRect().x,e.getBoundingClientRect().width,e.getBoundingClientRect().height]}));
  await p.screenshot({path:out+`focus-${route==='/'?'fi':'en'}-${theme}-font${font}.png`});
  await Promise.all([p.waitForURL(origin+(route==='/'?'/valmennus/':'/en/coaching/')),p.keyboard.press('Enter')]);await p.waitForLoadState();report.keyboard.push({font,theme,from:route,to:new URL(p.url()).pathname,...state});
  // Three actual navigation frames, with the elapsed midpoint recorded.
  for(const reducedMotion of ['no-preference','reduce']){
   await p.emulateMedia({colorScheme:theme,reducedMotion});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
   const id=`transition-${route==='/'?'fi':'en'}-${theme}-font${font}-${reducedMotion}`;
   await p.screenshot({path:out+id+'-before.png'});const start=performance.now();
   const nav=p.locator('.link').nth(2).click();await new Promise(r=>setTimeout(r,300));const midpoint=performance.now()-start;
   await p.screenshot({path:out+id+'-during.png'});await nav;await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out+id+'-after.png'});
   report.transitions.push({id,midpointMs:midpoint,to:new URL(p.url()).pathname,reducedMotion});
  }
 }
 await c.close();rmSync(profile,{recursive:true,force:true});writeFileSync(out+'native-report.json',JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({font,layouts:report.matrix.length,defaultDifferences:report.defaultComparison.filter(x=>!x.pixelsIdentical||!x.geometryIdentical).map(x=>x.id),homeOverflow:report.matrix.filter(x=>['/','/en/'].includes(x.route)&&x.overflow),keyboard:report.keyboard}));
}
