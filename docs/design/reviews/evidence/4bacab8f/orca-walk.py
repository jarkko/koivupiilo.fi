import json, subprocess, pathlib
out=pathlib.Path(__file__).parent
page='ce4f644a-3e37-4b4a-b118-ac1816b5ccac'
report=[]
def run(*args):
    p=subprocess.run(['orca',*args,'--page',page,'--json'],capture_output=True,text=True)
    d=json.loads(p.stdout)
    if p.returncode or not d.get('ok'): raise RuntimeError(str(d))
    return d['result']
for route,lang in [('/','fi'),('/en/','en')]:
    for width in [320,390,1440]:
        for theme in ['light','dark']:
            run('goto','--url','http://127.0.0.1:4193'+route)
            run('viewport','--width',str(width),'--height','844')
            run('set','media','--color-scheme',theme)
            snap=run('snapshot','--interactive')
            label='Valmennuksesta tarkemmin' if lang=='fi' else 'More about coaching'
            refs=snap['refs']
            matches=[k for k,v in refs.items() if v.get('role')=='link' and ('Valmennuksesta' in v.get('name','') if lang=='fi' else 'coaching' in v.get('name','').lower())]
            if not matches: raise RuntimeError(str(refs))
            ref=matches[0]; label=refs[ref]['name']
            run('click','--element','@'+ref)
            state=run('eval','--expression','({path:location.pathname,overflow:document.documentElement.scrollWidth-innerWidth,lang:document.documentElement.lang})')
            report.append({'language':lang,'width':width,'theme':theme,'label':label,'action':'click','result':state})
            run('goto','--url','http://127.0.0.1:4193'+route)
            snap=run('snapshot','--interactive'); label='English' if lang=='fi' else 'Suomeksi'
            ref=next(k for k,v in snap['refs'].items() if v.get('role')=='link' and v.get('name')==label)
            run('focus','--element','@'+ref);run('keypress','--key','Enter')
            state=run('eval','--expression','({path:location.pathname,lang:document.documentElement.lang})')
            report.append({'language':lang,'width':width,'theme':theme,'label':label,'action':'keyboard Enter','result':state})
            out.joinpath('orca-journeys.json').write_text(json.dumps(report,indent=2)+'\n')
for route in ['/studio/','/en/studio/','/valmennus/','/en/coaching/','/404.html']:
    run('goto','--url','http://127.0.0.1:4193'+route)
    snap=run('snapshot','--interactive')
    labels=[v['name'] for v in snap['refs'].values() if v.get('role')=='link']
    report.append({'route':route,'visibleLinks':labels})
    names=['Etusivulle','To the front page'] if route=='/404.html' else ['All products' if route.startswith('/en/') else 'Kaikki tuotteet']
    for label in names:
        if route=='/404.html':
            run('goto','--url','http://127.0.0.1:4193'+route)
            snap=run('snapshot','--interactive')
        ref=next(k for k,v in snap['refs'].items() if v.get('role')=='link' and v.get('name')==label)
        run('click','--element','@'+ref)
        state=run('eval','--expression','({path:location.pathname,lang:document.documentElement.lang})')
        report.append({'from':route,'label':label,'action':'click','result':state})
out.joinpath('orca-journeys.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'journeys':len(report),'status':'complete'}))
