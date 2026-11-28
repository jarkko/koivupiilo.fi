import {createRequire} from 'node:module';import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname,origin='http://127.0.0.1:4190',report={transitions:[],reproduction:[],paint:[]};
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr16-motion-');mkdirSync(join(profile,'Default'));writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:320,height:844},deviceScaleFactor:1});await c.route('**/*',r=>r.request().url().startsWith(origin)||r.request().url().startsWith('data:')?r.continue():r.abort());const p=await c.newPage();
 for(const route of ['/valmennus/','/studio/','/en/coaching/','/en/studio/'])for(const theme of ['light','dark'])for(const reducedMotion of ['no-preference','reduce']){
  await p.emulateMedia({colorScheme:theme,reducedMotion});const startRoute=route.startsWith('/en/')?'/en/':'/';await p.goto(origin+startRoute);await p.evaluate(()=>document.fonts.ready);
  const selector=route.includes('studio')?'a[href="'+route+'"].link':'a[href="'+route+'"].link';const link=p.locator(selector);await link.scrollIntoViewIfNeeded();const id=`transition-${route.replaceAll('/','_')}-${theme}-font${font}-${reducedMotion}`;
  await p.screenshot({path:out+'shots/'+id+'-before.jpg',type:'jpeg',quality:65});const start=performance.now();const nav=link.click();await new Promise(r=>setTimeout(r,300));const midpointMs=performance.now()-start;await p.screenshot({path:out+'shots/'+id+'-during.jpg',type:'jpeg',quality:65});await nav;await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out+'shots/'+id+'-after.jpg',type:'jpeg',quality:65});report.transitions.push({id,font,route,theme,reducedMotion,midpointMs,arrived:new URL(p.url()).pathname});
 }
 for(const route of ['/valmennus/','/studio/']){
  await p.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);const id=route.replaceAll('/','_')+'-font'+font;
  const after=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,targets:[...document.querySelectorAll('.button,.work-name')].map(e=>({text:e.textContent,style:{padding:getComputedStyle(e).paddingInline,wrap:getComputedStyle(e).overflowWrap}}))}));
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await p.screenshot({path:out+'shots/paint-'+id+'-current.png',fullPage:true});
  const css=await p.addStyleTag({content:'.work-name{overflow-wrap:inherit!important}.button{max-width:none!important;padding-inline:var(--sp-5)!important}'});await p.evaluate(()=>{for(const e of document.querySelectorAll('.work-name'))for(const n of e.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replaceAll('\u00ad','');});
  const before=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth}));await p.screenshot({path:out+'shots/paint-'+id+'-prior.png',fullPage:true});report.reproduction.push({route,font,before,after});
  await css.evaluate(e=>e.remove());await p.evaluate(()=>{for(const e of document.querySelectorAll('.work-name'))for(const n of e.childNodes)if(n.nodeType===3)n.textContent=n.textContent.replace('Valmentajakoulutus','Valmentaja\u00adkoulutus').replace('Esihenkilövalmennus','Esihenkilö\u00advalmennus');});await p.screenshot({path:out+'shots/paint-'+id+'-restored.png',fullPage:true});
 }
 await c.close();rmSync(profile,{recursive:true,force:true});writeFileSync(out+'transitions-report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({font,transitions:report.transitions.length,reproduction:report.reproduction}));
}
