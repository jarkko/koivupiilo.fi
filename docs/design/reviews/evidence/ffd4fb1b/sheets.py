from PIL import Image, ImageDraw
from pathlib import Path
import json, math
root=Path(__file__).parent
report=json.loads((root/'native-report.json').read_text())
for font in (16,32):
 for theme in ('light','dark'):
  for width in (320,390,1440):
   rows=[r for r in report['matrix'] if r['width']==width and r['scheme']==theme and int(r['font'][:-2])==font]
   sheet=Image.new('RGB',(1200,math.ceil(len(rows)/6)*710),'#ddd'); d=ImageDraw.Draw(sheet)
   for i,r in enumerate(rows):
    x=(i%6)*200;y=(i//6)*710; im=Image.open(root/r['screenshot']).convert('RGB')
    # Full-page overview plus legible first/bottom portions from the unchanged source capture.
    thumb=im.copy();thumb.thumbnail((195,450));sheet.paste(thumb,(x,y+24));
    tail=im.crop((0,max(0,im.height-min(im.height,width*1.15)),im.width,im.height));tail.thumbnail((195,225));sheet.paste(tail,(x,y+478))
    d.text((x+2,y+5),r['route'],fill='black')
   sheet.save(root/f'matrix-f{font}-{theme}-{width}.jpg',quality=82)
for route,name in [('/valmennus/','fi-coaching'),('/studio/','fi-studio'),('/en/coaching/','en-coaching'),('/en/studio/','en-studio')]:
 rows=[r for r in report['matrix'] if r['route']==route]
 tiles=[]
 for r in rows:
  im=Image.open(root/r['screenshot']);targets=[t for t in r['targets'] if t['href'] and t['href'].startswith('mailto:')] if 'studio' in name else [t for t in r['targets'] if not t['href']]
  y0=min(t['rect'][1] for t in targets)-32;y1=max(t['rect'][1]+t['rect'][3] for t in targets)+100
  crop=im.crop((0,max(0,int(y0)),im.width,min(im.height,int(y1))));crop.thumbnail((375,700))
  tiles.append((r,crop))
 sheet=Image.new('RGB',(1500,math.ceil(len(tiles)/4)*750),'#ddd');d=ImageDraw.Draw(sheet)
 for i,(r,crop) in enumerate(tiles):
  x=(i%4)*375;y=(i//4)*750;d.text((x+4,y+5),f'{r["width"]} {r["scheme"]} {r["font"]}',fill='black');sheet.paste(crop,(x,y+25))
 sheet.save(root/f'targets-{name}.jpg',quality=85)
transitions=json.loads((root/'transitions-report.json').read_text())['transitions']
for font in (16,32):
 rows=[r for r in transitions if r['font']==font]
 sheet=Image.new('RGB',(1200,math.ceil(len(rows)/2)*460),'#ddd');d=ImageDraw.Draw(sheet)
 for i,r in enumerate(rows):
  x=(i%2)*600;y=(i//2)*460;d.text((x+2,y+3),r['id'],fill='black')
  for j,phase in enumerate(('before','during','after')):
   im=Image.open(root/'shots'/f'{r["id"]}-{phase}.jpg');im.thumbnail((198,430));sheet.paste(im,(x+j*200,y+25))
 sheet.save(root/f'transition-strips-font{font}.jpg',quality=80)
