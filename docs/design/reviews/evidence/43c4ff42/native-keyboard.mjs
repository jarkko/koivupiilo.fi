import {createRequire} from 'node:module';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname,rows=[];
for(const font of [16,32]){
 const profile=mkdtempSync('/tmp/pr14-keys-');mkdirSync(join(profile,'Default'));writeFileSync(join(profile,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
 const c=await chromium.launchPersistentContext(profile,{headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}),p=await c.newPage();
 for(const width of [320,390,1440])for(const theme of ['light','dark'])for(const route of ['/studio/','/en/studio/']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:theme});await p.goto('http://127.0.0.1:4192'+route);await p.evaluate(()=>document.fonts.ready);const keys=[];
  for(let i=0;i<7;i++){await p.keyboard.press('Tab');keys.push(await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e),r=e.getBoundingClientRect();return {label:e.textContent.trim()||e.getAttribute('aria-label'),href:e.getAttribute('href'),focusVisible:e.matches(':focus-visible'),outline:s.outline,inBounds:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight}}));}
  const id=`${route.startsWith('/en/')?'en':'fi'}-${width}-${theme}-font${font}`;await p.screenshot({path:out+`keyboard-${id}.png`});await p.keyboard.press('Enter');await p.waitForLoadState('load');rows.push({id,keys,destination:new URL(p.url()).pathname});
 }
 await c.close();rmSync(profile,{recursive:true,force:true});
}
writeFileSync(out+'native-keyboard.json',JSON.stringify(rows,null,2)+'\n');console.log(JSON.stringify({cases:rows.length,failed:rows.filter(r=>!r.keys[6].focusVisible||!r.keys[6].inBounds)}));
