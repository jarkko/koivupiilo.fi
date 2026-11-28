exec(open('/tmp/umami-ux-walk.py').read().split('rows=[]')[0])
import re
rows=[]
for lang in ['fi','en']:
 for width in [390,1440]:
  cli('goto','--page',PAGE,'--url','http://127.0.0.1:4183'+('/ratametsuri/' if lang=='fi' else '/en/ratametsuri/'))
  cli('viewport','--page',PAGE,'--width',str(width),'--height','900','--scale','1',*(['--mobile'] if width==390 else []))
  snap=subprocess.check_output(['orca','snapshot','--page',PAGE,'--selector','footer','--interactive'],text=True)
  label='Tietosuoja' if lang=='fi' else 'Privacy'
  ref=re.search(r'link "'+label+r'" \[ref=(\w+)\]',snap).group(1)
  cli('click','--page',PAGE,'--element','@'+ref)
  privacy=ev('JSON.stringify({path:location.pathname,title:document.title,controller:document.querySelector("section[aria-labelledby=controller]").innerText})')
  snap=subprocess.check_output(['orca','snapshot','--page',PAGE,'--interactive'],text=True)
  label='Yritys' if lang=='fi' else 'Company'
  ref=re.search(r'link "'+label+r'" \[ref=(\w+)\]',snap).group(1)
  cli('click','--page',PAGE,'--element','@'+ref)
  company=ev('JSON.stringify({path:location.pathname,title:document.title,business:document.body.innerText.includes("3458206-1"),email:document.body.innerText.includes("jarkko@koivupiilo.fi"),office:document.body.innerText.includes("Kangasala")})')
  rows.append({'lang':lang,'width':width,'privacy':privacy,'company':company,'actions':['Tietosuoja' if lang=='fi' else 'Privacy',label]})
  assert company['business'] and company['email'] and company['office']
(OUT/'trust-journeys.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n')
print('Four product-footer/privacy/company trust continuations passed.')
