import pathlib,subprocess,shutil,re,html,json
root=pathlib.Path('/Users/jarkko/orca/workspaces/koivupiilo.fi/umami-tracking');previous=pathlib.Path('/tmp/umami-review-previous')
shutil.copytree(root/'output',previous,dirs_exist_ok=True)
diff=subprocess.check_output(['git','diff','origin/main','--','src/_data/copy.yml'],cwd=root,text=True).splitlines()
old=[x[len('-            - '):] for x in diff if x.startswith('-            - ')]
new=[x[len('+            - '):] for x in diff if x.startswith('+            - ')]
for path in previous.rglob('*.html'):
    s=path.read_text();s=re.sub(r'<script[^>]+data-website-id="ef890bbf-00ce-42a4-bb7b-0d0adbedc9a7"[^>]*></script>','',s)
    if path.relative_to(previous).as_posix() in ['tietosuoja/index.html','en/privacy/index.html']:
        for a,b in zip(old,new):s=s.replace(html.escape(b,quote=True).replace('&#x27;','&#39;'),html.escape(a,quote=True).replace('&#x27;','&#39;')).replace(b,a)
        s=s.replace('28.11.2026','24.11.2026').replace('28 November 2026','24 November 2026')
    path.write_text(s)
print(previous)
