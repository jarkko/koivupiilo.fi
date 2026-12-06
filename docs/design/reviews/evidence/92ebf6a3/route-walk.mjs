import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const out=new URL('.',import.meta.url).pathname,origin='http://127.0.0.1:4191';
const b=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}),p=await b.newPage();
const routes=['/','/tuotteet/','/studio/','/valmennus/','/yritys/','/tietosuoja/','/en/','/en/products/','/en/studio/','/en/coaching/','/en/company/','/en/privacy/'];
const report=[];
for(const width of [320,390,1440])for(const route of routes){
 await p.setViewportSize({width,height:900});await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
 const expected=await p.locator('.site-head>.lang').getAttribute('href');
 const label=await p.locator('.site-head>.lang').innerText();await p.locator('.site-head>.lang').click();await p.waitForLoadState('load');
 const target=new URL(p.url()).pathname;await p.locator('.site-head>.lang').click();await p.waitForLoadState('load');
 report.push({width,route,label,expected,target,back:new URL(p.url()).pathname,pass:expected===target&&new URL(p.url()).pathname===route});
}
await p.goto(origin+'/404.html');report.push({route:'/404.html',links:await p.locator('.site-head a').evaluateAll(es=>es.map(e=>({label:e.textContent.trim()||e.getAttribute('aria-label'),href:e.getAttribute('href')})))});
await b.close();writeFileSync(out+'route-journeys.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({roundTrips:report.length-1,failed:report.filter(r=>r.pass===false)}));
