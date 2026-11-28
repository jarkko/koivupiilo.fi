import subprocess,json,pathlib,re,shutil
out=pathlib.Path('docs/design/reviews/evidence/96688bc6');page='868a5c5a-88b2-4ba2-8f3e-e518b089a807'
def cmd(*args):
 p=subprocess.run(['orca',*args,'--json'],text=True,capture_output=True,check=True);r=json.loads(p.stdout);assert r['ok'],r;return r['result']
def ev(s):
 r=cmd('eval','--page',page,'--expression',s)['result'];return json.loads(r) if isinstance(r,str) else r
def click(label):
 s=subprocess.check_output(['orca','snapshot','--page',page,'--interactive'],text=True);ref=re.search(r'link "'+re.escape(label)+r'" \[ref=(\w+)\]',s).group(1);return cmd('click','--page',page,'--element','@'+ref)
rows=[]
for lang in ['fi','en']:
 for width in [390,1440]:
  cmd('goto','--page',page,'--url','http://127.0.0.1:4185'+('/ratametsuri/' if lang=='fi' else '/en/ratametsuri/'))
  cmd('viewport','--page',page,'--width',str(width),'--height','900','--scale','1',*(['--mobile'] if width==390 else []))
  cmd('set','media','--page',page,'--color-scheme','dark' if width==1440 else 'light','--reduced-motion','reduce')
  click('Tietosuoja' if lang=='fi' else 'Privacy')
  expected='/tietosuoja/' if lang=='fi' else '/en/privacy/'
  first=ev('JSON.stringify({path:location.pathname,counters:document.querySelectorAll("script[src*=umami]").length,resources:performance.getEntriesByType("resource").filter(e=>e.name.includes("umami")).length,overflow:document.documentElement.scrollWidth>innerWidth,controller:document.querySelector("section[aria-labelledby=controller]").innerText})');assert first['path']==expected and not first['counters'] and not first['resources'] and not first['overflow']
  click('English' if lang=='fi' else 'Suomeksi');other=ev('JSON.stringify(location.pathname)');assert other!=expected
  click('Suomeksi' if lang=='fi' else 'English');assert ev('JSON.stringify(location.pathname)')==expected
  cmd('keypress','--page',page,'--key','Tab');focus=ev('JSON.stringify({label:document.activeElement.textContent.trim(),visible:document.activeElement.matches(":focus-visible"),outline:getComputedStyle(document.activeElement).outlineStyle})');assert focus['visible']
  snap=cmd('screenshot','--page',page);name=f'live-privacy-{lang}-{width}.png';shutil.copyfile(snap['path'],out/name)
  click('Yritys' if lang=='fi' else 'Company');company=ev('JSON.stringify({path:location.pathname,business:document.body.innerText.includes("3458206-1"),email:document.body.innerText.includes("jarkko@koivupiilo.fi"),office:document.body.innerText.includes("Kangasala")})');assert company['business'] and company['email'] and company['office']
  rows.append({'lang':lang,'width':width,'privacy':first,'languageRoundTrip':True,'otherLanguage':other,'focus':focus,'company':company,'screenshot':str(out/name)})
(out/'live-walk.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');print('Four live product/privacy/language/company walks passed.')
