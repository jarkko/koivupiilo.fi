// Native browser preferences/zoom supplement the Orca interaction walkthrough.
import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname, origin='http://127.0.0.1:4191';
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html'];
const report={matrix:[],desktopComparison:[],zoom:[],transitions:[]};
const oldCSS=execFileSync('git',['show','origin/main:frontend/styles/tokens.css'],{encoding:'utf8'}).replaceAll('../fonts/hanken-grotesk-latin-400-650.woff2','/_bridgetown/static/hanken-grotesk-latin-400-650-I2QHATHG.woff2')+execFileSync('git',['show','origin/main:frontend/styles/index.css'],{encoding:'utf8'}).replace('@import "./tokens.css";','');
const measure=()=>{const rect=e=>{let r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};const h=document.querySelector('.site-head'),b=h.querySelector('.brand'),l=h.querySelector('.lang'),n=h.querySelector('nav');const br=rect(b),lr=rect(l);return {path:location.pathname,font:getComputedStyle(document.documentElement).fontSize,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,header:rect(h),brand:br,lang:lr,nav:rect(n),overlap:br.x<lr.right&&br.right>lr.x&&br.y<lr.bottom&&br.bottom>lr.y,headerOutOfBounds:[...h.querySelectorAll('a')].filter(e=>{let r=rect(e);return r.x<-.5||r.right>innerWidth+.5}).map(e=>e.textContent.trim()||e.getAttribute('aria-label')),links:[...h.querySelectorAll('a')].map(e=>({label:e.textContent.trim()||e.getAttribute('aria-label'),href:e.getAttribute('href'),current:e.getAttribute('aria-current'),lang:e.lang,hreflang:e.hreflang,...rect(e)})),main:rect(document.querySelector('main')),scheme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'};};
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr14-native-');mkdirSync(join(profile,'Default'));
 writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:1440,height:900},deviceScaleFactor:1});
 const p=await c.newPage();
 for(const route of routes)for(const width of [320,390,1440])for(const theme of ['light','dark']){
  await p.setViewportSize({width,height:width===1440?900:844});await p.emulateMedia({colorScheme:theme});
  await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const id=`${route.replaceAll('/','_').replace('.html','')||'root'}-${width}-${theme}-font${font}`;
  const m=await p.evaluate(measure);const file=`header${id}.png`;
  await p.screenshot({path:out+file,clip:{x:0,y:0,width,height:Math.ceil(m.header.bottom)+12}});
  report.matrix.push({id,...m,screenshot:file});
  if(width===1440){
   await p.evaluate(()=>{const h=document.querySelector('.site-head'),a=h.querySelector('.lang'),li=document.createElement('li');li.className='lang';a.className='';li.append(a);h.querySelector('ul').append(li);document.querySelectorAll('link[rel=stylesheet],style').forEach(e=>e.remove());});
   await p.addStyleTag({content:oldCSS});await p.evaluate(()=>document.fonts.ready);
   const prior=await p.evaluate(measure);report.desktopComparison.push({id,current:m,prior,deltas:m.links.map((a,i)=>({label:a.label,dx:a.x-prior.links[i].x,dy:a.y-prior.links[i].y,dw:a.w-prior.links[i].w,dh:a.h-prior.links[i].h})),mainDelta:m.main.y-prior.main.y});
  }
 }
 console.log(JSON.stringify({font,matrix:report.matrix.length,overlaps:report.matrix.filter(r=>r.overlap).length,headerOutOfBounds:report.matrix.filter(r=>r.headerOutOfBounds.length).length}));
 if(font===16){
  await p.setViewportSize({width:1440,height:900});const settings=await c.newPage();await settings.goto('chrome://settings/appearance');
  for(const zoom of ['1','1.1','1.25','1.5','1.75','2']){
   await settings.locator('select#zoomLevel').selectOption(zoom);
   for(const route of routes)for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);const m=await p.evaluate(measure);report.zoom.push({zoom:Number(zoom),...m});if(zoom==='2'&&['/','/en/'].includes(route))await p.screenshot({path:out+`zoom200-${route==='/'?'fi':'en'}-${theme}.png`});}
  }
  await settings.close();
 }
 await c.close();rmSync(profile,{recursive:true,force:true});writeFileSync(out+'native-report.json',JSON.stringify(report,null,2)+'\n');
}
console.log(JSON.stringify({matrix:report.matrix.length,zoom:report.zoom.length,overflow:report.matrix.filter(r=>r.overflow>0).map(r=>({id:r.id,overflow:r.overflow})),desktopDeltas:report.desktopComparison.filter(r=>r.deltas.some(d=>Math.abs(d.dx)>.5||Math.abs(d.dy)>.5)||Math.abs(r.mainDelta)>.5).map(r=>({id:r.id,deltas:r.deltas,mainDelta:r.mainDelta})),zoomFailures:report.zoom.filter(r=>r.overlap||r.headerOutOfBounds.length||r.overflow>0).map(r=>({path:r.path,zoom:r.zoom,overflow:r.overflow}))}));
