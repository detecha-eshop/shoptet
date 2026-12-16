import sys,json,subprocess
from PIL import Image,ImageFilter,ImageDraw
d=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./data20.js').map(x=>[x.ps.slice(4,-4),x.bg])))"]))
S=1000
def make(k,bg,out):
    im=Image.open(bg).convert('RGB');w,h=im.size
    # čtvercový výřez z horní-střední části (scéna), zvětšení na S
    c=min(w,h);top=max(0,int((h-c)*0.4));im=im.crop(((w-c)//2,top,(w-c)//2+c,top+c)).resize((S,S),Image.LANCZOS)
    # jemné ztmavení vpravo dole, ať produkt vynikne
    g=Image.new('L',(S,S),0);gd=ImageDraw.Draw(g)
    for i in range(S):
        gd.line([(0,i),(S,i)],fill=int(110*max(0,(i-S*0.45)/(S*0.55))**1.4))
    im=im.filter(ImageFilter.GaussianBlur(2.2));im=Image.composite(Image.new('RGB',(S,S),(20,22,18)),im,g)
    p=Image.open('cut-'+k+'.png').convert('RGBA');bb=p.getbbox();p=p.crop(bb)
    H=int(S*0.50);r=H/p.height
    if p.width*r>S*0.5: r=S*0.5/p.width
    p=p.resize((int(p.width*r),int(p.height*r)),Image.LANCZOS)
    x=S-p.width-70;y=S-p.height-64
    sh=Image.new('RGBA',(S,S),(0,0,0,0));a=p.split()[3].point(lambda v:int(v*0.55))
    blk=Image.new('RGBA',p.size,(0,0,0,255));blk.putalpha(a);sh.paste(blk,(x+14,y+22),blk);sh=sh.filter(ImageFilter.GaussianBlur(22));el=Image.new('RGBA',(S,S),(0,0,0,0));ImageDraw.Draw(el).ellipse([x+p.width*0.04,y+p.height-26,x+p.width*0.96,y+p.height+22],fill=(0,0,0,150));el=el.filter(ImageFilter.GaussianBlur(14));sh.alpha_composite(el)
    im=im.convert('RGBA');im.alpha_composite(sh);im.alpha_composite(p,(x,y))
    im.convert('RGB').save(out,quality=88)
for k,bg in d:
    if len(sys.argv)>1 and k not in sys.argv[1:]:continue
    make(k,bg,'detecha-'+k+'-scena.jpg')
