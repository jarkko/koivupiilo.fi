from pathlib import Path
from html.parser import HTMLParser
from PIL import Image, ImageChops
import json
root=Path(__file__).parent
class Scan(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.stack=[];self.hits=[]
 def handle_starttag(self,tag,attrs):
  if tag not in ['meta','link','img','br','input','hr','source','area','base','wbr']:self.stack.append(tag)
  for k,v in attrs:
   if v and '\u00ad' in v:self.hits.append({'tag':tag,'attribute':k,'value':v,'inHead':'head' in self.stack})
 def handle_endtag(self,tag):
  if tag in self.stack:self.stack=self.stack[:len(self.stack)-1-self.stack[::-1].index(tag)]
 def handle_data(self,data):
  if '\u00ad' in data:self.hits.append({'tags':self.stack.copy(),'text':data.strip(),'inHead':'head' in self.stack})
text=[]
for p in Path('output').rglob('*.html'):
 parser=Scan();parser.feed(p.read_text())
 if parser.hits:text.append({'file':str(p),'occurrences':parser.hits})
pixels=[]
for p in (root/'shots').glob('*-font16-prior.jpg'):
 cur=p.with_name(p.name.replace('-prior.jpg','.jpg'));a=Image.open(cur).convert('RGB');b=Image.open(p).convert('RGB');diff=ImageChops.difference(a,b); gray=diff.convert('L');hist=gray.histogram();n=a.width*a.height
 pixels.append({'id':cur.stem,'width':a.width,'height':a.height,'differentPixels':n-hist[0],'pixelsAbove16':sum(hist[17:]),'fractionAbove16':sum(hist[17:])/n,'bounds':diff.getbbox()})
paints=[]
for p in (root/'shots').glob('paint-*-font16-current.png'):
 a=Image.open(p).convert('RGB')
 for suffix in ['prior','restored']:
  b=Image.open(p.with_name(p.name.replace('-current.png','-'+suffix+'.png'))).convert('RGB');diff=ImageChops.difference(a,b);hist=diff.convert('L').histogram();paints.append({'id':p.stem,'comparison':suffix,'differentPixels':a.width*a.height-hist[0],'pixelsAbove16':sum(hist[17:]),'bounds':diff.getbbox()})
(root/'text-and-pixels.json').write_text(json.dumps({'softHyphenOccurrences':text,'defaultJPEGDifferences':pixels,'settledPNGComparisons':paints},ensure_ascii=True,indent=2)+'\n')
print(json.dumps({'softHyphenFiles':len(text),'headOrAttributeLeaks':[h for t in text for h in t['occurrences'] if h['inHead'] or 'attribute' in h],'maxDefaultFractionAbove16':max(x['fractionAbove16'] for x in pixels),'settledPNGComparisons':paints}))
