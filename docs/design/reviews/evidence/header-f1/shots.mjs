import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=process.argv[2], origin='http://127.0.0.1:4191';
const exe='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const res=[];
for (const font of [16,32]) {
  const prof=mkdtempSync('/tmp/hdr-');mkdirSync(join(prof,'Default'));
  writeFileSync(join(prof,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
  const c=await chromium.launchPersistentContext(prof,{executablePath:exe,headless:true,viewport:{width:390,height:844},deviceScaleFactor:2});
  const p=await c.newPage();
  for (const route of ['/','/en/']) for (const theme of ['light','dark']) for (const w of [320,390,1440]) {
    await p.setViewportSize({width:w,height:w>1000?900:700}); await p.emulateMedia({colorScheme:theme});
    await p.goto(origin+route); await p.evaluate(()=>document.fonts.ready);
    const r=await p.evaluate(()=>{const b=document.querySelector('.brand').getBoundingClientRect(),l=document.querySelector('.site-head > .lang').getBoundingClientRect();const ov=!(l.left>=b.right||l.top>=b.bottom||l.bottom<=b.top);return {ov,over:document.documentElement.scrollWidth-innerWidth}});
    const id=`${route==='/'?'fi':'en'}-${w}-${theme}-font${font}`; res.push({id,...r});
    const h=await p.evaluate(()=>document.querySelector('.site-head').getBoundingClientRect().bottom);
    await p.screenshot({path:`${out}/${id}.png`,clip:{x:0,y:0,width:w,height:Math.ceil(h)+16}});
  }
  await c.close();
}
console.log(JSON.stringify(res.filter(r=>r.ov||r.over>0)), res.length);
