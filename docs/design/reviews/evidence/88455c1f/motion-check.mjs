import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/88455c1f',origin='http://127.0.0.1:4183';
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const results=[];
for(const width of [390,1440])for(const theme of ['light','dark'])for(const reduce of ['no-preference','reduce']){
 const ctx=await b.newContext({viewport:{width,height:900},colorScheme:theme,reducedMotion:reduce});
 await ctx.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const p=await ctx.newPage();await p.goto(origin+'/tietosuoja/');await p.evaluate(()=>document.fonts.ready);
 const id=`language-${width}-${theme}-${reduce}`,paths=[];
 paths.push(`${root}/${id}-before.jpg`);await p.screenshot({path:paths.at(-1),type:'jpeg',quality:78});
 const start=Date.now();await p.locator('header a[href="/en/privacy/"]').click();
 await p.waitForTimeout(Math.max(0,300-(Date.now()-start)));const middleMs=Date.now()-start;
 paths.push(`${root}/${id}-300ms.jpg`);await p.screenshot({path:paths.at(-1),type:'jpeg',quality:78});
 await p.evaluate(()=>document.fonts.ready);paths.push(`${root}/${id}-after.jpg`);await p.screenshot({path:paths.at(-1),type:'jpeg',quality:78});
 const focus=[];
 for(let i=0;i<8;i++){await p.keyboard.press('Tab');focus.push(await p.evaluate(()=>({label:document.activeElement.textContent.trim()||document.activeElement.getAttribute('aria-label'),visible:document.activeElement.matches(':focus-visible'),outline:getComputedStyle(document.activeElement).outlineStyle})));}
 results.push({id,width,theme,reducedMotion:reduce,middleMs,path:new URL(p.url()).pathname,screenshots:paths,focus});await ctx.close();
}
await b.close();writeFileSync(`${root}/motion-report.json`,JSON.stringify(results,null,2)+'\n');console.log(JSON.stringify({cases:results.length,paths:results.map(r=>r.path),captureMs:results.map(r=>r.middleMs)}));
