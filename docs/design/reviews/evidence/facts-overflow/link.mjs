import {createRequire} from 'node:module';import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const [out,origin]=process.argv.slice(2);
for (const font of [16,32]){const prof=mkdtempSync('/tmp/f-');mkdirSync(join(prof,'Default'));writeFileSync(join(prof,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
const c=await chromium.launchPersistentContext(prof,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:320,height:900},deviceScaleFactor:2});const p=await c.newPage();
for (const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await p.goto(origin+'/');await p.evaluate(()=>document.fonts.ready);
for(const a of await p.$$('a.link')){if((await a.textContent()).includes('Valmennuksesta')){await a.scrollIntoViewIfNeeded();const b=await a.boundingBox();await p.screenshot({path:`${out}/link-${theme}-font${font}.png`,clip:{x:0,y:Math.max(0,b.y-60),width:320,height:b.height+120}});}}}
await c.close();}
