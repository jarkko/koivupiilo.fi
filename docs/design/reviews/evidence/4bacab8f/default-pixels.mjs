import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname;
const c=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const p=await c.newPage({viewport:{width:320,height:844},reducedMotion:'reduce'});
await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:4193')||r.request().url().startsWith('data:')?r.continue():r.abort());
const priorCSS='.link{flex-wrap:nowrap;gap:var(--sp-2)} .facts{grid-template-columns:repeat(auto-fit,minmax(max(var(--fact-min),40%),1fr))} @media(min-width:62rem){.facts{grid-template-columns:repeat(auto-fit,minmax(var(--fact-min),max-content))}}';
for(const [route,width] of [['/studio/',320],['/en/ratametsuri/beta/',390],['/en/coaching/',1440]]){
 await p.setViewportSize({width,height:844});await p.goto('http://127.0.0.1:4193'+route);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
 const id=route.replaceAll('/','_')+width;
 await p.screenshot({path:out+`compare-${id}-current.png`,fullPage:true});
 const style=await p.addStyleTag({content:priorCSS});
 await p.screenshot({path:out+`compare-${id}-prior.png`,fullPage:true});
 await style.evaluate(e=>e.remove());
 await p.screenshot({path:out+`compare-${id}-settled.png`,fullPage:true});
}
await c.close();
