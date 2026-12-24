"""Rebuilds the profile README and every picture in assets/readme/.

  python3 tools/readme/build.py              writes README.md and assets/readme/
  python3 tools/readme/build.py --out DIR    writes DIR/README.md and DIR/assets/readme/ instead, to look first

Needs macOS (for its fonts), Google Chrome, Python 3.10+ and Pillow. Words and links are in content.js, the page in page.html, its parts in parts.html.
"""
import argparse,json,math,os,pathlib,random,re,subprocess,tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageChops
HERE=pathlib.Path(__file__).resolve().parent
CHROME=os.environ.get('CHROME','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
C=json.loads(re.search(r'CONTENT=(\{.*\});',(HERE/'content.js').read_text(),re.S)[1])

def shot(url,out,w,h,zoom,work):
    """Photographs url. Returns what the page reported about its layout, if anything."""
    r=subprocess.run([CHROME,'--headless=new','--no-first-run','--allow-file-access-from-files','--user-data-dir='+tempfile.mkdtemp(dir=work),'--hide-scrollbars',f'--force-device-scale-factor={zoom}',f'--window-size={max(w,500)},{max(h,300)}','--virtual-time-budget=9000','--enable-logging=stderr',f'--screenshot={out}',url],capture_output=True,text=True,timeout=60)
    if not out.exists(): raise SystemExit(f'Chrome made no picture of {url}\n{r.stderr[-800:]}')
    m=re.search(r'RECTS (\{.*?\})"?, source',r.stderr);return json.loads(m[1].replace('~','"')) if m else None

# ---------- parts: cover, buttons, banners, counter, seaweed ----------
SMALL={'enter':(220,64),'back':(220,64),'count&n=1':(92,34),'count&n=2':(92,34),**{'b-'+w['banner']:(200,40) for w in C['works']}}
KIND={'pc':(846,1280,800,'top',2),'phone':(360,800,1160,'top-phone',3)}   # page width, cover size, cover name, zoom
def parts(work,pool):
    P=work/'parts';P.mkdir()
    def small(s):
        w,h=SMALL[s];f=work/f"p-{s.replace('&','-')}.png";shot(f'{HERE.as_uri()}/parts.html?s={s}',f,w,h,3,work);return Image.open(f).convert('RGB').crop((0,0,w*3,h*3))
    def cover(a):
        n,e=a;_,w,h,s,_=KIND[n];f=work/f'cv-{n}{e}.png';shot(f'{HERE.as_uri()}/parts.html?s={s}&eye={e}',f,w,h,2,work);Image.open(f).convert('RGB').crop((0,0,w*2,h*2)).save(f)
    covers=[pool.submit(cover,(n,e)) for n in KIND for e in (0,1)];F=dict(zip(SMALL,pool.map(small,SMALL)));[c.result() for c in covers]
    for s,i in F.items():
        if s[:5]!='count': i.save(P/(s+'.webp'),quality=92,method=6)
    F['count&n=1'].save(P/'count-still.webp',lossless=True,method=6);new_mark().save(P/'new.webp',lossless=True,method=6)
    return P,[F['count&n=1'],F['count&n=2'],F['count&n=1']]

COLOR={'H':(47,90,80),'S':(251,238,224),'E':(214,160,32),'K':(98,122,196),'O':(216,72,60),'B':(165,112,79)}
AI='...HHHHH...|..HHHHHHH..|.HHHHHHHHH.|.HHHHHHHHH.|.HHSHSHSHH.|.HSSSSSSSH.|.HSESSSESH.|.HSSSSSSSH.|.HHSSSSSHH.|.HHKKSKKHH.|.HKKKKKKKH.|.HKKBBBKOH.|.HKSBBBSOH.|.HKKBBBKKH.|.HHKKKKKHH.|..HKKKKKH..'.split('|')
GREEN=[(38,104,74),(62,150,108),(120,204,158)]
def seaweed(w,f,x0=None):
    """One frame of the swaying pixel seaweed; x0 is where the tiny Ai stands, as a share of the width."""
    H=20;i=Image.new('RGBA',(w,H),(0,0,0,0));r=random.Random(7);x=2
    if x0 is not None:
        s=Image.new('RGBA',(11,16),(0,0,0,0))
        for y,row in enumerate(AI):
            for c,ch in enumerate(row):
                if ch!='.': s.putpixel((c,y),COLOR[ch]+(255,))
        i.paste(s,(int(x0*w)-5,H-16),s)
    while x<w-3:
        h=r.randint(4,10) if x0 is not None and abs(x-x0*w)<9 else r.randint(5,14);c=r.choice(GREEN[:2]);p=r.random()*2
        for y in range(h):
            d=round(math.sin(math.pi*2*f/4+p+y*.42)*1.4*(y/h));X=x+d;Y=H-1-y
            for k,col in ((0,c),(1,GREEN[2] if y%4==1 else c))+(((-1,c),) if y%5==2 else ())+(((2,c),) if y%5==4 else ()):
                if 0<=X+k<w: i.putpixel((X+k,Y),col+(255,))
        x+=r.choice((4,5,6,8,9))
    return i.resize((w*6,120),Image.NEAREST)
STAND={'line1':None,'line2':.93,'line3':.62}   # she stands nearer in each line down the page
def new_mark():
    i=Image.new('RGBA',(22,9),(196,32,44,255))
    for y,row in enumerate(['X...X.XXXX.X...X.X','XX..X.X....X...X.X','X.X.X.XXX..X.X.X.X','X..XX.X....XX.XX..','X...X.XXXX.X...X.X']):
        for x,ch in enumerate(row):
            if ch=='X': i.putpixel((x+2,y+2),(255,238,120,255))
    return i.resize((132,54),Image.NEAREST)

# ---------- page: photographed twice, then cut at every data-s ----------
def pages(work,P,pool):
    def one(j):
        n,z=j;w,_,_,_,k=KIND[n];return shot(f'{HERE.as_uri()}/page.html?w={n}&parts={P.as_uri()}/&cover={(work/f"cv-{n}0.png").as_uri()}',work/f'pg-{n}-{z}.png',w,3400,k if z=='hi' else 1,work)
    jobs=[(n,z) for n in KIND for z in ('hi','lo')];return dict(zip(jobs,pool.map(one,jobs)))
def save(O,name,fr,ms=0,loop=0,**o):
    o={'quality':88,'method':6}|o
    if len(fr)>1: fr[0].save(O/(name+'-still.webp'),**o);fr[0].save(O/(name+'.webp'),save_all=True,append_images=fr[1:],duration=ms,loop=loop,minimize_size=True,**o)
    else: fr[0].save(O/(name+'.webp'),**o)
def cut(work,O,n,rects,count):
    w,_,_,_,k=KIND[n];r=rects[n,'hi'];H=r['h'];pre='phone-' if n=='phone' else ''
    if H>3400: raise SystemExit(f'the {n} page is {H}px tall; raise the 3400 in pages()')
    hi=Image.open(work/f'pg-{n}-hi.png').convert('RGB').crop((0,0,w*k,H*k));lo=Image.open(work/f'pg-{n}-lo.png').convert('RGB').crop((0,0,w,H)).resize((w*k,H*k),Image.NEAREST);pg=hi.copy()
    box=lambda b:tuple(round(v*k) for v in (b[0],b[1],b[0]+b[2],b[1]+b[3]))
    for b in r['lo']: c=tuple(round(v)*k for v in (b[0],b[1],b[0]+b[2],b[1]+b[3]));pg.paste(lo.crop(c),c)   # dot letters
    for b in r['hi']: pg.paste(hi.crop(box(b)),box(b))                                                         # pictures stay smooth
    for (name,cols,y),(_,_,y2) in zip(r['s'],r['s'][1:]):
        base=pg.crop((0,y*k,w*k,y2*k))
        if name=='cover':      # the light goes out of her eyes for a moment
            c=box(r['cover']);z=(c[2]-c[0],c[3]-c[1]);v0,v1=(Image.open(work/f'cv-{n}{e}.png').resize(z,Image.LANCZOS) for e in (0,1));x=ImageChops.difference(v0,v1).point(lambda v:255 if v>6 else 0).getbbox()
            b=base.copy();b.paste(v1.crop(x),(c[0]+x[0],c[1]+x[1]));save(O,pre+name,[base,b,base],[7000,1600,1400],3,quality=86)
        elif name=='count':    # somebody else is here for a moment
            c=box(r['cnt']);fr=[]
            for i in count: b=base.copy();b.paste(i.resize((c[2]-c[0],c[3]-c[1]),Image.LANCZOS),(c[0],c[1]-y*k));fr.append(b)
            save(O,pre+name,fr,[11000,900,4000],lossless=True)
        elif name in STAND:
            fr=[]
            for f in range(4): g=seaweed(120 if n=='phone' else 282,f,STAND[name]);g=g.resize((w*k,round(g.height*w*k/g.width)),Image.NEAREST);b=base.copy();b.paste(g,(0,(b.height-g.height)//2),g);fr.append(b)
            save(O,pre+name,fr,[420]*4)
        else:
            for c in range(cols): save(O,pre+name+(str(c+1) if cols>1 else ''),[base.crop((c*w*k//cols,0,(c+1)*w*k//cols,base.height))],quality=90)

# ---------- README.md: the slices stacked without gaps, each with its link and its words as alt text ----------
def readme():
    L='https://greenwakame.github.io/greenwakame/';G=L+'games/wakame/';ZN='https://zenn.dev/greenwakame';RP='https://github.com/greenwakame?tab=repositories';PH='https://commons.wikimedia.org/wiki/File:Epic_Sunset._(Unsplash).jpg'
    R='(prefers-reduced-motion: reduce)';P='(max-width: 600px)';D='./assets/readme/';EN=C['english']
    def pic(n,alt,url=None,w='100%',move=False,name=None):
        s=(f'<source media="{P} and {R}" srcset="{D}phone-{n}-still.webp" />' if move else '')+f'<source media="{P}" srcset="{D}phone-{n}.webp" />'+(f'<source media="{R}" srcset="{D}{n}-still.webp" />' if move else '')
        i=f'<picture>{s}<img src="{D}{n}.webp" alt="{alt}" width="{w}" align="top" /></picture>'
        return (f'<a name="{name}"></a>' if name else '')+(f'<a href="{url}">{i}</a>' if url else i)
    row=lambda n,items:''.join(pic(f'{n}{i+1}',a,u,f'{100//len(items)}%') for i,(a,u) in enumerate(items))
    s=[pic('cover','greenwakame。AIと作る、ゲームと映像と記録。最新作はサウンドノベル「わかめの揺れる頃に」。夕焼けの村に、浴衣姿の記録係アイが立っている。「できました」を、確かめる。',G,move=True,name='cover'),
     row('menu',[('更新履歴','#history'),('作品','#works'),('管理人','#about'),('リンク','#links')]),
     pic('welcome','ようこそ。ここはgreenwakameのページです。この先のゲームは、音が鳴り、怖い絵が出ます。苦手な方は、ここで引き返してください。'),
     row('gate',[('ENTER ゲームをはじめる',G),('引き返す 作品の一覧を見る',L+'works/')]),
     pic('count','現在の閲覧者数 1人',move=True),pic('line1','',move=True),
     pic('history','更新履歴',name='history')]+[pic(f'history{i+1}',f"{h['date']} {h['kind']}{h['title']}{h['end']}",h['url']) for i,h in enumerate(C['history'])]+[
     pic('works','作品',name='works')]+[pic(f'works{i+1}',f"{w['title']} {w['text']}",w['url']) for i,w in enumerate(C['works'])]+[
     pic('line2','わかめの列の右端に、小さなアイが立っている',move=True),
     pic('about','管理人',name='about'),pic('about1','。'.join(f'{a}：{b}' for a,b in C['about'])+'。'+EN),
     '<a name="links"></a>'+row('links',[('作品集サイト',L),('Zenn',ZN),('リポジトリ',RP),('一番上へ','#cover')]),
     pic('line3','わかめの列の中ほどに、小さなアイが立っている。さっきより近い',move=True),
     pic('foot','物語はフィクション、人物はオリジナルです。絵は画像生成AI（Animagine XL 4.0）で描き、手を加えました。背景写真（加工して使用）：Epic Sunset by Andre Benz（CC0）。推奨環境：音の出る端末と、明るい部屋',PH)]
    li=lambda a:'\n'.join(f'<li>{x}</li>' for x in a)
    return '<p align="center">\n'+'\n'.join(s)+f'''
</p>

<details>
<summary>文字で読む / Read as text</summary>
<p>この先のゲームは、音が鳴り、怖い絵が出ます。<br /><a href="{G}">ゲームをはじめる</a>　／　<a href="{L}works/">作品の一覧を見る</a></p>
<h3>更新履歴</h3>
<ul>
{li(f"""{h['date']} {h['kind']}<a href="{h['url']}">{h['title']}</a>{h['end']}""" for h in C['history'])}
</ul>
<h3>作品</h3>
<ul>
{li(f"""<a href="{w['url']}">{w['title']}</a><br />{w['text']}""" for w in C['works'])}
</ul>
<h3>管理人</h3>
<ul>
{li(f'<b>{a}</b>：{b}' for a,b in C['about'])}
</ul>
<p>{EN}</p>
<h3>リンク</h3>
<p><a href="{L}">作品集サイト</a>　／　<a href="{ZN}">Zenn</a>　／　<a href="{RP}">リポジトリ</a></p>
<p><sub>物語はフィクション、人物はオリジナルです。絵は画像生成AI（Animagine XL 4.0）で描き、手を加えました。<br />背景写真（加工して使用）：<a href="{PH}">Epic Sunset</a> by Andre Benz（CC0）</sub></p>
</details>
'''

def main():
    a=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter);a.add_argument('--out',type=pathlib.Path,default=HERE.parents[1]);out=a.parse_args().out.resolve()
    O=out/'assets'/'readme';O.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t,ThreadPoolExecutor(4) as pool:
        work=pathlib.Path(t);new=work/'new';new.mkdir();P,count=parts(work,pool);rects=pages(work,P,pool)
        for n in KIND: cut(work,new,n,rects,count)
        text=readme();used=set(re.findall(r'assets/readme/([\w-]+\.webp)',text));made={f.name for f in new.iterdir()}
        if used!=made: raise SystemExit(f'README.md and the pictures do not match: {sorted(used^made)}')
        for f in O.glob('*.webp'):
            if f.name not in made: f.unlink()
        for f in new.iterdir(): (O/f.name).write_bytes(f.read_bytes())
    (out/'README.md').write_text(text);print(len(made),'pictures,',sum(f.stat().st_size for f in O.glob('*.webp'))//1024,'KB ->',out)
if __name__=='__main__': main()
