import subprocess,json,pathlib,shutil,time
ROOT=pathlib.Path('/Users/jarkko/orca/workspaces/koivupiilo.fi/umami-tracking')
OUT=ROOT/'docs/design/reviews/evidence/88455c1f'
OUT.mkdir(parents=True,exist_ok=True)
PAGE='ae827759-ebb6-4fcd-9c5f-0270bbfa2fbf'
def cli(*args):
    p=subprocess.run(['orca',*args,'--json'],capture_output=True,text=True)
    if p.returncode: raise RuntimeError(p.stdout+p.stderr)
    obj=json.loads(p.stdout)
    if not obj.get('ok'): raise RuntimeError(obj)
    return obj['result']
def ev(js):
    obj=cli('eval','--page',PAGE,'--expression',js)['result']
    return json.loads(obj) if isinstance(obj,str) else obj
def shot(name):
    r=cli('full-screenshot','--page',PAGE,'--format','jpeg')
    shutil.copyfile(r['path'],OUT/(name+'.jpg'))
    return str((OUT/(name+'.jpg')).relative_to(ROOT))
measure=r'''JSON.stringify((()=>{const root=document.documentElement;const visible=[...document.querySelectorAll('main p,main h1,main h2,footer a,header a')].filter(e=>e.getClientRects().length);return {url:location.pathname,lang:root.lang,viewport:innerWidth,rootFont:getComputedStyle(root).fontSize,bodyFont:getComputedStyle(document.body).fontSize,scrollWidth:root.scrollWidth,overflow:root.scrollWidth>innerWidth,headings:[...document.querySelectorAll('main h1,main h2')].map(e=>e.textContent.trim()),outOfBounds:visible.filter(e=>{let r=e.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(e=>e.textContent.trim().slice(0,65)),scripts:[...document.querySelectorAll('script[src*=umami]')].map(e=>({defer:e.defer,visibleRects:e.getClientRects().length,site:e.dataset.websiteId,domains:e.dataset.domains})),scheme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',links:[...document.querySelectorAll('a')].filter(e=>e.getClientRects().length).map(e=>({label:e.textContent.trim()||e.getAttribute('aria-label'),href:e.getAttribute('href'),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})),text:document.querySelector('main').innerText};})())'''
rows=[]
for route,lang in [('/tietosuoja/','fi'),('/en/privacy/','en')]:
    for width in [390,1440]:
        for theme in ['light','dark']:
            for font in [16,32]:
                cli('goto','--page',PAGE,'--url','http://127.0.0.1:4183'+route)
                cli('viewport','--page',PAGE,'--width',str(width),'--height','900',*(['--mobile'] if width==390 else []))
                cli('set','media','--page',PAGE,'--color-scheme',theme)
                ev('document.documentElement.style.fontSize='+json.dumps(str(font)+'px')+'; document.fonts.ready.then(()=>true)')
                name=f'{lang}-{width}-{theme}-font{font}'
                row=ev(measure);row['screenshot']=shot(name)
                row['label']=name;rows.append(row)
            print(json.dumps({'completed':f'{lang}-{width}-{theme}','cases':len(rows)}),flush=True)
(OUT/'walk-report.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n')
# CSS page zoom checks supplement the real default-size matrix; explicitly not native browser zoom.
zooms=[]
for route in ['/tietosuoja/','/en/privacy/']:
    cli('goto','--page',PAGE,'--url','http://127.0.0.1:4183'+route)
    cli('viewport','--page',PAGE,'--width','1440','--height','900')
    for zoom in [1,1.1,1.25,1.5,1.75,2]:
        ev(f'document.documentElement.style.zoom={zoom};true')
        row=ev(measure);row['cssZoom']=zoom;zooms.append(row)
    shot(('fi' if route=='/tietosuoja/' else 'en')+'-csszoom200')
(OUT/'zoom-report.json').write_text(json.dumps(zooms,indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'matrix':len(rows),'matrixOverflow':[r['label'] for r in rows if r['overflow'] or r['outOfBounds']],'cssZoomCases':len(zooms)}),flush=True)
