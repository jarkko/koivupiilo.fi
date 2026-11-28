import {createRequire} from 'node:module';import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const [out,origin]=process.argv.slice(2);const res=[];
for (const font of [16,32]){const prof=mkdtempSync('/tmp/f-');mkdirSync(join(prof,'Default'));writeFileSync(join(prof,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
const c=await chromium.launchPersistentContext(prof,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:390,height:844},deviceScaleFactor:2});const p=await c.newPage();
for (const route of ['/','/en/']) for (const theme of ['light','dark']) for (const w of [320,390,1440]){
await p.setViewportSize({width:w,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
const r=await p.evaluate(()=>{const f=document.querySelector('.facts').getBoundingClientRect();const l=document.querySelector('main .link').getBoundingClientRect();return {over:document.documentElement.scrollWidth-innerWidth,top:f.top+scrollY,bottom:Math.max(f.bottom,l.bottom)+scrollY}});
const id=`${route==='/'?'fi':'en'}-${w}-${theme}-font${font}`;res.push({id,over:r.over});
const y=Math.max(0,r.top-40);await p.screenshot({path:`${out}/${id}.png`,fullPage:true,clip:{x:0,y,width:w,height:Math.min(r.bottom-y+40,1400)}});}
await c.close();}
console.log(JSON.stringify(res.filter(r=>r.over>0)),res.length);
