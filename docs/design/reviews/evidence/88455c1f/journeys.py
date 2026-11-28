exec(open('/tmp/umami-ux-walk.py').read().split('rows=[]')[0])
def viewportshot(name):
    r=cli('screenshot','--page',PAGE)
    shutil.copyfile(r['path'],OUT/(name+'.png'))
    return str((OUT/(name+'.png')).relative_to(ROOT))
journeys=[]
for theme in ['light','dark']:
    cli('goto','--page',PAGE,'--url','http://127.0.0.1:4183/tietosuoja/')
    cli('viewport','--page',PAGE,'--width','390','--height','844','--scale','1','--mobile')
    cli('set','media','--page',PAGE,'--color-scheme',theme)
    cli('snapshot','--page',PAGE,'--interactive')
    # Ref is read from the interactive tree rather than assumed.
    snap=subprocess.check_output(['orca','snapshot','--page',PAGE,'--interactive'],text=True)
    import re
    ref=re.search(r'link "English" \[ref=(\w+)\]',snap).group(1)
    before=viewportshot('switch-'+theme+'-before')
    start=time.monotonic();cli('click','--page',PAGE,'--element','@'+ref)
    first=viewportshot('switch-'+theme+'-first-settled');elapsed=time.monotonic()-start
    after=viewportshot('switch-'+theme+'-after')
    result=ev(measure);result.update(before=before,firstSettled=first,after=after,firstSettledSeconds=elapsed)
    assert result['url']=='/en/privacy/'
    snap=subprocess.check_output(['orca','snapshot','--page',PAGE,'--interactive'],text=True)
    ref=re.search(r'link "Suomeksi" \[ref=(\w+)\]',snap).group(1)
    cli('click','--page',PAGE,'--element','@'+ref)
    assert ev('JSON.stringify(location.pathname)')=='/tietosuoja/'
    cli('keypress','--page',PAGE,'--key','Tab')
    focused=ev('JSON.stringify({tag:document.activeElement.tagName,text:document.activeElement.textContent.trim(),outline:getComputedStyle(document.activeElement).outlineStyle})')
    result['firstKeyboardFocus']=focused
    journeys.append(result)
# Capture changed paragraphs at large text without the browser's full-page bitmap size limit.
large=[]
for route,lang in [('/tietosuoja/','fi'),('/en/privacy/','en')]:
    for width in [390,1440]:
        for theme in ['light','dark']:
            cli('goto','--page',PAGE,'--url','http://127.0.0.1:4183'+route)
            cli('viewport','--page',PAGE,'--width',str(width),'--height','900','--scale','1',*(['--mobile'] if width==390 else []))
            cli('set','media','--page',PAGE,'--color-scheme',theme)
            ev('document.documentElement.style.fontSize="32px"; document.fonts.ready.then(()=>true)')
            coords=ev('JSON.stringify((()=>{const p=document.querySelector("main section p:nth-of-type(2)"); const r=p.getBoundingClientRect(); const links=[...document.querySelectorAll("header a")].map(e=>({text:e.textContent.trim()||e.getAttribute("aria-label"),x:e.getBoundingClientRect().x,right:e.getBoundingClientRect().right}));window.scrollTo(0,window.scrollY+r.top-25);return {top:r.top+window.scrollY,height:r.height,links};})())')
            name=f'{lang}-{width}-{theme}-large-paragraph'
            paths=[viewportshot(name+'-start')]
            if coords['height']>830:
                ev('window.scrollBy(0,650);true');paths.append(viewportshot(name+'-end'))
            large.append({'route':route,'width':width,'theme':theme,'coords':coords,'screenshots':paths})
(OUT/'journeys.json').write_text(json.dumps({'languageRoundTrips':journeys,'largeParagraphs':large},indent=2,ensure_ascii=False)+'\n')
print('Language round trips and eight large-paragraph inspections completed.',flush=True)
