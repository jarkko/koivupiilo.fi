import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdtempSync,mkdirSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname,origin='http://127.0.0.1:4191';
const oldCSS=execFileSync('git',['show','origin/main:frontend/styles/tokens.css'],{encoding:'utf8'}).replaceAll('../fonts/hanken-grotesk-latin-400-650.woff2','/_bridgetown/static/hanken-grotesk-latin-400-650-I2QHATHG.woff2')+execFileSync('git',['show','origin/main:frontend/styles/index.css'],{encoding:'utf8'}).replace('@import "./tokens.css";','');
const results={states:[],transitions:[],inherited:[]};
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr14-states-');mkdirSync(join(profile,'Default'));writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',viewport:{width:390,height:844}}),p=await c.newPage();
 for(const theme of ['light','dark'])for(const route of ['/studio/','/en/studio/']){
  await p.emulateMedia({colorScheme:theme});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const label=`${route.startsWith('/en/')?'en':'fi'}-${theme}-font${font}`;
  const state=()=>p.evaluate(()=>{let a=document.querySelector('.site-head>.lang'),s=getComputedStyle(a),b=getComputedStyle(a,'::after'),cur=document.querySelector('nav [aria-current=page]'),cs=getComputedStyle(cur,'::after');return {label:a.textContent,lang:a.lang,hreflang:a.hreflang,href:a.getAttribute('href'),current:a.getAttribute('aria-current'),color:s.color,background:getComputedStyle(document.body).backgroundColor,outline:s.outline,focusVisible:a.matches(':focus-visible'),indicator:{border:b.border,background:b.backgroundColor,width:b.width,height:b.height},navCurrent:{label:cur.textContent,indicator:cs.backgroundColor}}});
  const r={label,default:await state()};await p.locator('.site-head>.lang').hover();r.hover=await state();await p.screenshot({path:out+`hover-${label}.png`});
  await p.mouse.move(0,0);for(let i=0;i<7;i++)await p.keyboard.press('Tab');r.focus=await state();await p.screenshot({path:out+`native-focus-${label}.png`});results.states.push(r);
  for(const reducedMotion of ['no-preference','reduce']){
   await p.emulateMedia({colorScheme:theme,reducedMotion});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
   const id=label+'-'+reducedMotion;await p.screenshot({path:out+`timed-before-${id}.png`});
   const t=performance.now();await p.locator('.site-head>.lang').click({noWaitAfter:true});
   await new Promise(r=>setTimeout(r,Math.max(0,300-(performance.now()-t))));const frameMs=performance.now()-t;
   await p.screenshot({path:out+`timed-300ms-${id}.png`});await p.waitForLoadState('load');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out+`timed-after-${id}.png`});
   results.transitions.push({id,frameMs,path:new URL(p.url()).pathname});
  }
 }
 if(font===32){for(const route of ['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html']){
  await p.setViewportSize({width:320,height:844});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
  const measure=()=>p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,outside:[...document.querySelectorAll('main *,footer *')].filter(e=>{let r=e.getBoundingClientRect();return r.right>innerWidth+.5&&e.textContent.trim()}).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.trim().slice(0,80),right:e.getBoundingClientRect().right})),headerHeight:document.querySelector('header').getBoundingClientRect().height}));
  const current=await measure();await p.evaluate(()=>{let h=document.querySelector('.site-head'),a=h.querySelector('.lang'),li=document.createElement('li');li.className='lang';a.className='';li.append(a);h.querySelector('ul').append(li);document.querySelectorAll('link[rel=stylesheet],style').forEach(e=>e.remove());});await p.addStyleTag({content:oldCSS});await p.evaluate(()=>document.fonts.ready);results.inherited.push({route,current,prior:await measure()});
 }}
 await c.close();rmSync(profile,{recursive:true,force:true});
}
writeFileSync(out+'state-report.json',JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify({states:results.states.length,transitions:results.transitions.length,inherited:results.inherited.map(r=>({route:r.route,current:r.current.overflow,prior:r.prior.overflow}))}));
