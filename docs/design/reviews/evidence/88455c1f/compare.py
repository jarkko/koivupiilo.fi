exec(open('/tmp/umami-ux-walk.py').read().split('rows=[]')[0])
measureGeometry=r'''document.fonts.ready.then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(JSON.stringify({width:innerWidth,geometry:[...document.querySelectorAll('header,header a,main,main h1,main h2,main p,main a,footer,footer a')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,text:e.textContent.trim().slice(0,45),x:r.x,y:r.y,w:r.width,h:r.height}})}))))))'''
rows=[]
for route in ['/','/en/','/ratametsuri/','/en/ratametsuri/','/ratametsuri/beta/','/en/ratametsuri/beta/','/yritys/','/en/company/']:
    for width in [390,1440]:
        observations=[]
        for port in [4184,4183]:
            cli('goto','--page',PAGE,'--url',f'http://127.0.0.1:{port}'+route)
            cli('viewport','--page',PAGE,'--width',str(width),'--height','900','--scale','1',*(['--mobile'] if width==390 else []))
            cli('set','media','--page',PAGE,'--color-scheme','dark' if width==390 else 'light','--reduced-motion','reduce')
            observations.append(ev(measureGeometry))
        rows.append({'route':route,'width':width,'sameGeometry':observations[0]==observations[1],'before':observations[0],'after':observations[1]})
    print(json.dumps({'checked':route,'same':all(r['sameGeometry'] for r in rows if r['route']==route)}),flush=True)
headers=[]
for route,lang in [('/tietosuoja/','fi'),('/en/privacy/','en')]:
    for port in [4184,4183]:
        cli('goto','--page',PAGE,'--url',f'http://127.0.0.1:{port}'+route)
        cli('viewport','--page',PAGE,'--width','390','--height','844','--scale','1','--mobile')
        cli('set','media','--page',PAGE,'--color-scheme','light','--reduced-motion','reduce')
        ev('document.documentElement.style.fontSize="32px";true')
        data=ev('JSON.stringify([...document.querySelectorAll("header a")].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {label:e.textContent.trim()||e.getAttribute("aria-label"),x:r.x,y:r.y,w:r.width,h:r.height}}))')
        name=f'{lang}-header-font32-'+('before' if port==4184 else 'after')
        shotResult=cli('screenshot','--page',PAGE);shutil.copyfile(shotResult['path'],OUT/(name+'.png'))
        headers.append({'route':route,'port':port,'geometry':data,'screenshot':str((OUT/(name+'.png')).relative_to(ROOT))})
(OUT/'script-geometry.json').write_text(json.dumps({'comparisons':rows,'privacyHeadersLargeText':headers,'method':'Previous-output fixture removes only the added site-wide tag, restores the two old privacy paragraphs and update dates from origin/main; CSS/assets/layouts remain identical. Script-only routes compared after fonts and two animation frames, with reduced motion.'},indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'comparisons':len(rows),'mismatches':[{'route':r['route'],'width':r['width']} for r in rows if not r['sameGeometry']]}),flush=True)
