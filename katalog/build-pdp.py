import re
import json,re,os
B=os.path.dirname(os.path.abspath(__file__))
t=json.load(open(B+'/tipy-detecha.json'));r=json.load(open(B+'/reference-detecha.json'))
SL=["karbolineum-extra","fest-primer","karbolineum-olej","superkov","superkov-satin","superfest","aluna","ekoban-lak","ekoban","ekoban-forte","ekoban-forte-plus","izoban","epoxyban","estedien-ek-90","protiskluzova-prisada","tlumex-plast","tlumex-plast-plus","detastop","detastop-koncentrat","detakryl-protiplisnovy"]
EXCL={17,18,33,86}
out={s:{"tips":[],"refs":[],"faq":[]} for s in SL}
for x in t['tips']:
    if x.get('generic'):continue
    for p in x.get('products',[]):
        if p in out:out[p]['tips'].append([x['title'].strip(),x['text'].strip()])
def thumb(u,sz):return re.sub(r'(\.(jpe?g|png))$',r'-%s\1'%sz,u,flags=re.I)
def short(txt):
    s=re.sub(r'\s+',' ',txt).strip()
    if len(s)<=230:return s
    cut=s[:230];i=max(cut.rfind('. '),cut.rfind('! '))
    return (cut[:i+1] if i>80 else cut.rsplit(' ',1)[0]+'…')
for x in r:
    o=x.get('order_on_site')
    if o in EXCL:continue
    prods=x.get('products_corrected') or x.get('products',[])
    imgs=[i['url'] for i in x.get('images',[])]
    if not imgs:continue
    item={"t":x['title'].replace('￼','').strip(),"p":x.get('place') or '',"x":short(x.get('text','')),"m":thumb(imgs[0],'610x488'),"i":imgs[:8],"ba":bool(x.get('before_after')),"o":o}
    for p in prods:
        if p in out:out[p]['refs'].append(dict(item))
for s in out:
    out[s]['refs'].sort(key=lambda a:(not a['ba'],a['o'] or 999))
    out[s]['refs']=out[s]['refs'][:12]
    for a in out[s]['refs']:a.pop('o',None)
for x in t['qa']:
    if x.get('faq_ok') is False or not x.get('q_short'):continue
    for p in x.get('products',[]):
        if p in out:out[p]['faq'].append([x['q_short'].strip(),x.get('answer_short_cs','').strip()])
def fx(v):
    import re as _r
    v=_r.sub(r'\s*Přečtěte si hodnocení[^.]*\.?','',v)
    return v.replace('na vlhký poklad','na vlhký podklad').replace('Plechová střešní krytiny','Plechová střešní krytina').replace('chlór','chlor')
for s_,v in out.items():
    seen=set()
    for t_ in v['tips']:
        t_[0]=fx(t_[0]);t_[1]=fx(t_[1])
        if t_[0] in seen and 'vlhký podklad' in t_[1]:t_[0]='Aplikujte na vlhký podklad'
        seen.add(t_[0])
    for r_ in v['refs']:
        r_['t']=fx(r_['t']);x=fx(r_['x'])
        x=x.replace('Nátěr: Karbolineum extra odstín palisandr Nátěr:','Karbolineum extra, odstín palisandr. Nátěr:').replace('SUPERKOV','Superkov')
        x=re.sub(r'(?<=[0-9a-zá-ž]) (Nátěr|Foto|Aplikace|Podklad|Natíráno|Plocha)\b',r'. \1',x)
        for a_,b_ in [('SUPERFEST','Superfest'),('ZELENÝ','zelený'),('HNĚDÝ','hnědý')]:x=x.replace(a_,b_)
        if x and x[-1] not in '.!?':x+='.'
        r_['x']=x
    for q_ in v['faq']:q_[0]=fx(q_[0]);q_[1]=fx(q_[1])
json.dump(out,open(B+'/../data/pdp.json','w'),ensure_ascii=False,separators=(',',':'))
print({s:(len(v['tips']),len(v['refs']),len(v['faq'])) for s,v in out.items()})
print(os.path.getsize(B+'/../data/pdp.json'))
