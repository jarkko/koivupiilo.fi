// Element screenshots: the coaching offers list and the studio CTA, 320/390/1440 x light/dark x font 16/32.
import {createRequire} from 'node:module';import {mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');
const [origin,out]=process.argv.slice(2);
const targets=[['/valmennus/','ul.work--plain','coaching'],['/studio/','a.button','studio'],['/en/coaching/','ul.work--plain','en-coaching'],['/en/studio/','a.button','en-studio']];
for (const font of [16,32]){
  const prof=mkdtempSync('/tmp/el-');mkdirSync(join(prof,'Default'));writeFileSync(join(prof,'Default','Preferences'),JSON.stringify({webkit:{webprefs:{default_font_size:font}}}));
  const c=await chromium.launchPersistentContext(prof,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,viewport:{width:320,height:900},deviceScaleFactor:2});
  const p=await c.newPage();
  for (const [route,sel,name] of targets) for (const theme of ['light','dark']) for (const w of [320,390,1440]){
    await p.setViewportSize({width:w,height:900});await p.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
    await p.goto(origin+route);await p.evaluate(()=>document.fonts.ready);
    const el=await p.$(sel);await el.scrollIntoViewIfNeeded();const b=await el.boundingBox();
    await p.screenshot({path:`${out}/${name}-${w}-${theme}-f${font}.png`,clip:{x:0,y:Math.max(0,b.y-24),width:w,height:b.height+48}});
  }
  await c.close();
}
