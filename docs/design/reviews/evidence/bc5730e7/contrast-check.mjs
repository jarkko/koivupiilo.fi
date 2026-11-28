import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const root='docs/design/reviews/evidence/bc5730e7';
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const rows=[];
for(const lang of ['fi','en'])for(const scheme of ['light','dark']){
 const c=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme});const p=await c.newPage();
 await p.goto('http://127.0.0.1:4179/'+(lang==='fi'?'':'en/')+'ratametsuri/beta/',{waitUntil:'networkidle'});
 await p.evaluate(()=>document.fonts.ready);
 const values=await p.evaluate(()=>{
  const luminance=rgb=>{const c=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  return ['.bp-tip > kbd:nth-child(2)','footer > p'].map(selector=>{
   const el=document.querySelector(selector),style=getComputedStyle(el);let a=el,bg;
   while(a){bg=getComputedStyle(a).backgroundColor;if(bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')break;a=a.parentElement}
   const x=luminance(style.color),y=luminance(bg);
   return {selector,color:style.color,background:bg,backgroundElement:a.tagName,ratio:(Math.max(x,y)+.05)/(Math.min(x,y)+.05),font:style.fontSize};
  });
 });
 rows.push({lang,scheme,values});
 await p.locator('footer').scrollIntoViewIfNeeded();await p.screenshot({path:`${root}/footer-${lang}-${scheme}.jpg`,type:'jpeg',quality:85});
 await c.close();
}
await b.close();
writeFileSync(`${root}/contrast-check.json`,JSON.stringify(rows,null,2)+'\n');
console.log(JSON.stringify(rows));
