from PIL import Image, ImageDraw
from pathlib import Path
import json, subprocess, io

root=Path('docs/design/reviews/evidence/623301a5')
shots=Path('design/shots/ratametsuri-layout-review')
report=json.loads((root/'layout-report.json').read_text())
def sheet(name, tiles, columns, width, height):
    prepared=[]
    for label,img in tiles:
        img=img.convert('RGB');img.thumbnail((width,height));prepared.append((label,img))
    rowheights=[max(img.height for _,img in prepared[i:i+columns])+28 for i in range(0,len(prepared),columns)]
    canvas=Image.new('RGB',(columns*width,sum(rowheights)), '#ddd')
    draw=ImageDraw.Draw(canvas)
    for i,(label,img) in enumerate(prepared):
        x=(i%columns)*width;y=sum(rowheights[:i//columns])
        draw.text((x+6,y+6),label,fill='#111')
        canvas.paste(img,(x,y+28))
    canvas.save(root/name,quality=85,optimize=True)
def matrix_tiles(kind,width,font):
    tiles=[]
    for r in report['matrix']:
        product='ratametsuri' in r['route']
        if product != (kind=='landing') or r['width']!=width or r['font']!=f'{font}px':continue
        img=Image.open(shots/(r['id']+'.png'))
        if font==16 and product:img=img.crop((0,0,img.width,min(img.height,900 if width==1440 else 844)))
        elif not product:
            row=r['elements'][0]; y=max(0,int(row['y'])-90); img=img.crop((0,y,img.width,min(img.height,y+int(row['h'])+180)))
        elif font==32:
            # Keep the header and the full beta section together, with an explicit crop gap.
            beta=next(e for e in r['elements'] if e['selector']=='.beta h2')
            button=next(e for e in r['elements'] if e['selector']=='.apply')
            pill=next(e for e in r['elements'] if e['selector']=='.pill')
            topheight=int(pill['y']+pill['h'])+20
            top=img.crop((0,0,img.width,topheight))
            detail=img.crop((0,max(topheight,int(beta['y'])-40),img.width,int(button['y']+button['h'])+45))
            joined=Image.new('RGB',(img.width,top.height+detail.height+28),'#ccc')
            joined.paste(top,(0,0));ImageDraw.Draw(joined).text((8,top.height+7),'[middle of page omitted]',fill='#111');joined.paste(detail,(0,top.height+28));img=joined
        tiles.append((r['id'],img))
    return tiles
sheet('landing-phone.jpg',matrix_tiles('landing',390,16),4,390,844)
sheet('landing-desktop.jpg',matrix_tiles('landing',1440,16),2,720,450)
sheet('products.jpg',matrix_tiles('products',390,16)+matrix_tiles('products',1440,16),2,720,500)
sheet('large-default-text.jpg',matrix_tiles('landing',390,32)+matrix_tiles('products',390,32)+matrix_tiles('landing',1440,32)+matrix_tiles('products',1440,32),4,500,650)
tiles=[]
for p in sorted(shots.glob('zoom2-*-detail.png')):tiles.append((p.stem,Image.open(p)))
sheet('zoom200.jpg',tiles,2,720,450)
paths=subprocess.check_output(['git','diff','--name-only','origin/main...HEAD','--','docs/design/baselines'],text=True).splitlines()
manifest=[];tiles=[]
import hashlib
for path in paths:
    p=Path(path);new=Image.open(p);old=Image.open(io.BytesIO(subprocess.check_output(['git','show','origin/main:'+path])))
    # Crop the affected row on products, first viewport on the product page.
    if '/products/' in path or '/tuotteet/' in path:
        # Show the full list so the row's rhythm remains visible.
        a,b=old,new
    else:
        h=900 if 'desktop' in path else 844
        a=old.crop((0,0,old.width,min(h,old.height)));b=new.crop((0,0,new.width,min(h,new.height)))
    for label,img in [('before',a),('after',b)]:
        if 'fi-FI' not in path:continue
        tiles.append((str(p.parent.relative_to('docs/design/baselines'))+'/'+p.stem+' '+label,img))
    manifest.append({'path':path,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'size':new.size})
sheet('baseline-before-after.jpg',tiles,4,360,600)
(root/'baseline-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Retained six JPEG contact sheets; baseline files:',len(paths))
