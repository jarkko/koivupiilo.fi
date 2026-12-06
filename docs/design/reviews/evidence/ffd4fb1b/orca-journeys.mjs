import {execFileSync} from 'node:child_process';
import {writeFileSync,copyFileSync,readFileSync} from 'node:fs';
const out=new URL('.',import.meta.url).pathname,page='617a3a01-0f47-4dc1-a243-e07c80460a6d',origin='http://127.0.0.1:4190';
const tail=process.argv.includes('--tail'),resume=process.argv.includes('--resume')||tail,log=resume?JSON.parse(readFileSync(out+'orca-journeys.json','utf8')):[];let refs={};
function call(args){const r=JSON.parse(execFileSync('orca',args.concat('--json'),{encoding:'utf8',maxBuffer:4e6}));if(!r.ok)throw Error(JSON.stringify(r));log.push({args,result:r.result});writeFileSync(out+'orca-journeys.json',JSON.stringify(log,null,2)+'\n');const x=r.result;let lines=x.effects?.page?.lines;if(x.refs)refs=x.refs;else if(lines){refs={};for(const l of lines){const m=l.match(/- link "(.*)" \[ref=(\w+)\]/);if(m)refs[m[2]]={role:'link',name:m[1]};}}return x;}
function go(route){const r=call(['goto','--page',page,'--url',origin+route]);if(!r.effects?.page)call(['snapshot','--page',page,'--interactive']);return r;}
function click(label){const ref=Object.keys(refs).find(k=>(refs[k].name===label||(label==='English'&&refs[k].name==='In English'))&&refs[k].role==='link');if(!ref)throw Error('missing label '+label);return call(['click','--page',page,'--element','@'+ref]);}
function evalPage(){return call(['eval','--page',page,'--expression','JSON.stringify({route:location.pathname,lang:document.documentElement.lang,title:document.title,overflow:document.documentElement.scrollWidth-innerWidth,headings:[...document.querySelectorAll("main h1,main h2,main h3")].map(e=>e.textContent.trim()),mail:[...document.querySelectorAll("main a[href^=\\"mailto:\\"]")].map(e=>({label:e.textContent.trim(),href:e.getAttribute("href")})),footer:document.querySelector("footer")?.innerText})']);}
if(!resume){call(['viewport','--page',page,'--width','390','--height','844','--mobile']);call(['exec','--page',page,'--command','set media dark']);
go('/');evalPage();click('Valmennuksesta tarkemmin');evalPage();click('Kaikki tuotteet');evalPage();}
for(const [fi,en] of [['/','/en/'],['/tuotteet/','/en/products/'],['/studio/','/en/studio/'],['/valmennus/','/en/coaching/'],['/yritys/','/en/company/'],['/tietosuoja/','/en/privacy/'],['/ratametsuri/','/en/ratametsuri/'],['/ratametsuri/beta/','/en/ratametsuri/beta/']]){
 if(tail||(resume&&!fi.startsWith('/ratametsuri')))continue;go(fi);click('English');const a=evalPage();if(!JSON.stringify(a).includes(en))throw Error('language route '+fi);click('Suomeksi');evalPage();
}
call(['viewport','--page',page,'--width','1440','--height','900']);call(['exec','--page',page,'--command','set media light']);
go('/en/');evalPage();click('About the studio');evalPage();click('Company');evalPage();
go('/');click('Tuotteet');click('Ratametsuri');evalPage();
const maker=Object.values(refs).filter(r=>r.role==='link').map(r=>r.name);writeFileSync(out+'product-maker-labels.json',JSON.stringify(maker,null,2));
go('/yritys/');evalPage();go('/en/company/');evalPage();
for(const route of ['/studio/','/en/studio/','/valmennus/','/en/coaching/']){go(route);evalPage();const r=call(['screenshot','--page',page,'--format','jpeg']);copyFileSync(r.path,out+'shots/orca-'+route.replaceAll('/','_')+'.jpg');}
console.log(JSON.stringify({commands:log.length,actions:log.filter(r=>r.args[0]==='click').length}));
