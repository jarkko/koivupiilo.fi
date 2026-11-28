import subprocess,json,pathlib,shutil,time
ROOT=pathlib.Path(__file__).resolve().parents[5]
OUT=pathlib.Path(__file__).resolve().parent
PAGE='47bbb181-cb98-43ff-b8e2-07202e47855d'
BASE='http://127.0.0.1:4191'
def cli(*args):
 p=subprocess.run(['orca',*args,'--json'],capture_output=True,text=True)
 if p.returncode: raise RuntimeError(p.stdout+p.stderr)
 o=json.loads(p.stdout)
 if not o.get('ok'): raise RuntimeError(o)
 return o['result']
def ev(js):
 r=cli('eval','--page',PAGE,'--expression',js)['result']
 return json.loads(r) if isinstance(r,str) else r
def shot(name):
 r=cli('screenshot','--page',PAGE);shutil.copyfile(r['path'],OUT/(name+'.png'));return name+'.png'
report=[]
for width in [390,1440]:
 for route,lang in [('/studio/','fi'),('/en/studio/','en')]:
  for theme in ['light','dark']:
   for reduced in ['no-preference','reduce']:
    cli('goto','--page',PAGE,'--url',BASE+route)
    cli('viewport','--page',PAGE,'--width',str(width),'--height','900',*(['--mobile'] if width==390 else []))
    cli('set','media','--page',PAGE,'--color-scheme',theme,'--reduced-motion',reduced)
    row={'width':width,'route':route,'theme':theme,'reduced':reduced,'keys':[]}
    label=f'{lang}-{width}-{theme}-{reduced}'
    cli('snapshot','--page',PAGE,'--interactive')
    # Each Tab uses the real browser key path, starting at the fresh document.
    for i in range(7):
     cli('keypress','--page',PAGE,'--key','Tab')
     row['keys'].append(ev('JSON.stringify((()=>{const e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e);return {label:e.textContent.trim()||e.getAttribute("aria-label"),href:e.getAttribute("href"),x:r.x,y:r.y,w:r.width,h:r.height,outline:s.outline,focusVisible:e.matches(":focus-visible")}})())'))
    row['focusScreenshot']=shot('focus-'+label)
    row['before']=shot('switch-before-'+label)
    # Enter from the seventh stop (the language link), then record the first settled response.
    t=time.monotonic();cli('keypress','--page',PAGE,'--key','Enter');row['settledMs']=round((time.monotonic()-t)*1000)
    row['firstSettled']=shot('switch-first-settled-'+label)
    row['destination']=ev('JSON.stringify({path:location.pathname,lang:document.documentElement.lang,title:document.title})')
    row['after']=shot('switch-after-'+label)
    report.append(row)
    print(json.dumps({'completed':label,'destination':row['destination']['path'],'settledMs':row['settledMs']}),flush=True)
(OUT/'orca-journeys.json').write_text(json.dumps(report,indent=2)+'\n')
