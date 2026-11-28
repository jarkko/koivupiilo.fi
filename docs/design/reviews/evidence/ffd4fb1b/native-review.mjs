// Independent PR16 native-font supplement: Orca has no default-font-size setting.
// Run after the production build, served at the origin below. External requests are blocked.
import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname,origin='http://127.0.0.1:4190';
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/'];
mkdirSync(out+'shots',{recursive:true});
const report={head:'64dcb15fe2cc676cbefcb63e273f269a95cbc2e7',matrix:[],defaultComparison:[],zoom:[],spacing:[],selection:[],keyboard:[],transitions:[]};
const idFor=(route,width,theme,font)=>`${route==='/'?'fi':route==='/en/'?'en':route.replaceAll('/','_').replace('.html','')}-${width}-${theme}-font${font}`;
const measure=()=>{
 const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
 const all=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().width);
 const visible=all.filter(e=>getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'&&!e.closest('.skip-link'));
 const outside=visible.filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+0.5||r.left<-.5});
 const textOutside=[];for(const e of visible){for(const n of e.childNodes){if(n.nodeType!==3||!n.textContent.trim())continue;const r=document.createRange();r.selectNode(n);for(const b of r.getClientRects())if(b.right>innerWidth+.5||b.left<-.5)textOutside.push({tag:e.tagName,cls:e.className,text:n.textContent.trim().slice(0,80),x:b.x,right:b.right});}}
 const targets=[...document.querySelectorAll('.button,.work-name')].map(e=>({text:e.textContent.trim(),rect:rect(e),padding:getComputedStyle(e).paddingInline,wrap:getComputedStyle(e).overflowWrap,href:e.getAttribute('href')}));
 const links=[...document.querySelectorAll('header a,footer a')];const overlaps=[];for(let i=0;i<links.length;i++)for(let j=i+1;j<links.length;j++){const a=links[i].getBoundingClientRect(),b=links[j].getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.5)overlaps.push([links[i].textContent.trim(),links[j].textContent.trim()]);}
 return {route:location.pathname,width:innerWidth,font:getComputedStyle(document.documentElement).fontSize,scheme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',overflow:document.documentElement.scrollWidth-innerWidth,height:document.documentElement.scrollHeight,outside:outside.map(e=>({tag:e.tagName,cls:e.className,rect:rect(e)})),textOutside,overlaps,targets,geometry:all.map(e=>[e.tagName,...rect(e)])};
};
const save=()=>writeFileSync(out+'native-report.json',JSON.stringify(report,null,2)+'\n');
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr16-native-');mkdirSync(join(profile,'Default'));
 writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:1440,height:900},deviceScaleFactor:1});
 await c.route('**/*',r=>r.request().url().startsWith(origin)||r.request().url().startsWith('data:')?r.continue():r.abort());
 const p=await c.newPage();
 for(const route of routes)for(const width of [320,390,1440])for(const theme of ['light','dark']){
  await p.setViewportSize({width,height:width===1440?900:844});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const id=idFor(route,width,theme,font),m=await p.evaluate(measure);
  const current=await p.screenshot({path:out+'shots/'+id+'.jpg',type:'jpeg',quality:65,fullPage:true});
  const item={id,...m,screenshot:'shots/'+id+'.jpg'};delete item.geometry;report.matrix.push(item);
  if(font===16){
   // Exact reversal of the only changed UI rules and copy bytes; no baseline build/branch mutation.
   const css=await p.addStyleTag({content:'.work-name{overflow-wrap:inherit!important}.button{max-width:none!important;padding-inline:var(--sp-5)!important}'});
   await p.evaluate(()=>{for(const e of document.querySelectorAll('.work-name'))for(const n of e.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replaceAll('\u00ad','');});
   const prior=await p.evaluate(measure),before=await p.screenshot({type:'jpeg',quality:65,fullPage:true});
   const comparison={id,pixelsIdentical:current.equals(before),geometryIdentical:JSON.stringify(m.geometry)===JSON.stringify(prior.geometry),priorOverflow:prior.overflow,currentOverflow:m.overflow};
   if(!comparison.pixelsIdentical||!comparison.geometryIdentical)await p.screenshot({path:out+'shots/'+id+'-prior.jpg',type:'jpeg',quality:65,fullPage:true});
   report.defaultComparison.push(comparison);await css.evaluate(e=>e.remove());
  }
 }
 console.log(JSON.stringify({stage:'matrix',font,cases:report.matrix.length,overflow:report.matrix.filter(r=>r.overflow>0).map(r=>r.id),defaultDifferences:report.defaultComparison.filter(r=>!r.pixelsIdentical||!r.geometryIdentical)}));save();
 for(const route of ['/valmennus/','/studio/','/en/coaching/','/en/studio/'])for(const theme of ['light','dark']){
  await p.setViewportSize({width:320,height:844});await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  if(route==='/valmennus/')report.selection.push({font,theme,...await p.evaluate(()=>{
   const headings=[...document.querySelectorAll('.work-name')].filter(e=>e.textContent.includes('\u00ad')).map(e=>{const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);const selection=s.toString();s.removeAllRanges();return {text:e.textContent,selected:selection,softHyphens:[...selection].filter(c=>c==='\u00ad').length};});
   return {headings,title:document.title,metadata:[...document.querySelectorAll('meta,link,script[type="application/ld+json"]')].map(e=>e.outerHTML).filter(s=>s.includes('\u00ad')),attributes:[...document.querySelectorAll('*')].flatMap(e=>[...e.attributes].filter(a=>a.value.includes('\u00ad')).map(a=>({tag:e.tagName,name:a.name,value:a.value})))};
  })});
  const css=await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});const m=await p.evaluate(measure);delete m.geometry;report.spacing.push({font,theme,...m});await p.screenshot({path:out+'shots/spacing-'+idFor(route,320,theme,font)+'.jpg',type:'jpeg',quality:65,fullPage:true});await css.evaluate(e=>e.remove());
 }
 if(font===16){
  await p.setViewportSize({width:1440,height:900});const settings=await c.newPage();await settings.goto('chrome://settings/appearance');
  for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){await settings.locator('select#zoomLevel').selectOption(zoom);for(const route of ['/valmennus/','/studio/','/en/coaching/','/en/studio/'])for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);const m=await p.evaluate(measure);delete m.geometry;report.zoom.push({zoom:Number(zoom),...m});if(zoom==='2')await p.screenshot({path:out+'shots/zoom200-'+idFor(route,1440,theme,font)+'.jpg',type:'jpeg',quality:65,fullPage:true});}}
  await settings.locator('select#zoomLevel').selectOption('1');await settings.close();
 }
 for(const route of ['/valmennus/','/studio/','/en/coaching/','/en/studio/']){
  await p.setViewportSize({width:320,height:844});await p.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const a=p.locator('main a[href^="mailto:"]').first();for(let i=0;i<45;i++){await p.keyboard.press('Tab');if(await a.evaluate(e=>e===document.activeElement))break;}
  report.keyboard.push({route,font,...await a.evaluate(e=>({label:e.textContent.trim(),href:e.getAttribute('href'),focused:e===document.activeElement,visible:e.matches(':focus-visible'),outline:getComputedStyle(e).outline,rect:[e.getBoundingClientRect().x,e.getBoundingClientRect().y,e.getBoundingClientRect().width,e.getBoundingClientRect().height]}))});await p.screenshot({path:out+'shots/focus-'+idFor(route,320,'dark',font)+'.jpg',type:'jpeg',quality:65});
 }
 await c.close();rmSync(profile,{recursive:true,force:true});save();console.log(JSON.stringify({stage:'font-complete',font,zoom:report.zoom.length,spacing:report.spacing.length,keyboard:report.keyboard.length}));
}
