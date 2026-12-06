// Sweep: every route x fi/en is in the route list; 320/390/1440 x light/dark x font 16/32.
// Reports horizontal overflow and the outermost elements that stick out. Optional screenshots.
import {createRequire} from 'node:module';import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const [origin,out,only]=process.argv.slice(2);
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/','/404.html','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/'];
const res=[];
for (const font of [16,32]){
  const prof=mkdtempSync('/tmp/sw-');mkdirSync(join(prof,'Default'));writeFileSync(join(prof,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
  const c=await chromium.launchPersistentContext(prof,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:320,height:800},deviceScaleFactor:out?2:1});
  const p=await c.newPage();
  for (const route of routes) for (const theme of ['light','dark']) for (const w of [320,390,1440]){
    if (only && !(w==320&&font==32)) continue;
    await p.setViewportSize({width:w,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
    await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
    const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const all=[...document.querySelectorAll('body *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.right>W+0.5});
      const outer=all.filter(e=>!all.includes(e.parentElement));
      return {over:document.documentElement.scrollWidth-W,els:outer.slice(0,4).map(e=>e.tagName.toLowerCase()+(e.className&&typeof e.className=='string'?'.'+e.className.trim().replace(/\s+/g,'.'):'')+' "'+(e.textContent||'').trim().slice(0,30)+'" r='+Math.round(e.getBoundingClientRect().right))}});
    res.push({route,theme,w,font,...r});
    if (out) await p.screenshot({path:`${out}/${route.replace(/\//g,'_')||'_'}-${w}-${theme}-f${font}.png`,fullPage:true});
  }
  await c.close();
}
const bad=res.filter(r=>r.over>0);
console.log(JSON.stringify(bad,null,1));console.log('cases',res.length,'bad',bad.length);
