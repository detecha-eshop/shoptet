"""Generuje HTML popisy produktů (šablona dt-desc) a filtrovací parametry ze sortiment.json + texty.json."""
import json, html, os, re, urllib.parse
D=json.load(open('sortiment.json')); T=json.load(open('texty.json'))
E=html.escape
IKONY={'štětec':('stetka','Štětec'),'váleček':('valecek','Váleček'),'nylonový váleček':('valecek','Nylonový váleček'),'stěrka':(None,'Stěrka'),'stříkání':('strikani','Stříkání')}
FILTRY={
 'karbolineum-extra':(['drevo','strechy'],'synteticky',['ploty','pergoly-a-altany','drevostavby-a-zahradni-domky','sindelove-strechy','podhledy']),
 'karbolineum-olej':(['drevo'],'synteticky',['drevene-podlahy-a-terasy','zahradni-nabytek']),
 'fest-primer':(['kov'],'synteticky',['ploty','zabradli','ocelove-konstrukce','plechove-strechy','zlaby-a-svody','zarubne-a-vrata']),
 'superkov':(['kov','strechy'],'synteticky',['plechove-strechy','ploty','zlaby-a-svody','zarubne-a-vrata','ocelove-konstrukce','zabradli']),
 'superkov-satin':(['kov','strechy'],'synteticky',['plechove-strechy','ploty','zlaby-a-svody','zarubne-a-vrata','ocelove-konstrukce','zabradli']),
 'superfest':(['kov','strechy'],'synteticky',['plechove-strechy','ploty','zlaby-a-svody','ocelove-konstrukce']),
 'aluna':(['kov','strechy'],'synteticky',['ploty','zabradli','zlaby-a-svody','plechove-strechy','ocelove-konstrukce']),
 'ekoban-lak':(['beton-a-podlahy'],'vodou-reditelny',['zdivo-a-omitky','sklepy','obytne-mistnosti']),
 'ekoban':(['beton-a-podlahy'],'vodou-reditelny',['sklepy','obytne-mistnosti','zdivo-a-omitky']),
 'ekoban-forte':(['beton-a-podlahy'],'vodou-reditelny',['sklepy','schody','dilny','zdivo-a-omitky']),
 'ekoban-forte-plus':(['beton-a-podlahy'],'vodou-reditelny',['garaze','dilny','balkony-a-lodzie','schody','sklepy']),
 'izoban':(['beton-a-podlahy'],'synteticky',['garaze','bazeny-a-jimky','balkony-a-lodzie','sklepy','dilny','zdivo-a-omitky']),
 'epoxyban':(['beton-a-podlahy'],'epoxidovy',['garaze','dilny','komercni-prostory','sklepy','bazeny-a-jimky']),
 'estedien-ek-90':(['beton-a-podlahy'],'synteticky',['zamkova-dlazba','zdivo-a-omitky','bazeny-a-jimky','sklepy']),
 'protiskluzova-prisada':(['beton-a-podlahy'],'pripravky-a-prisady',['garaze','dilny','schody','balkony-a-lodzie','sklepy']),
 'tlumex-plast':(['kov'],'synteticky',['podvozek-auta','ocelove-konstrukce']),
 'tlumex-plast-plus':(['kov'],'synteticky',['podvozek-auta','ocelove-konstrukce','zlaby-a-svody','bazeny-a-jimky']),
 'detastop':(['plisne'],'pripravky-a-prisady',['obytne-mistnosti','koupelny-a-pradelny','sklepy','fasady-a-exterier']),
 'detastop-koncentrat':(['plisne'],'pripravky-a-prisady',['fasady-a-exterier','obytne-mistnosti','koupelny-a-pradelny','sklepy']),
 'detakryl-protiplisnovy':(['plisne'],'vodou-reditelny',['obytne-mistnosti','koupelny-a-pradelny','sklepy']),
}
import unicodedata
def fname(u):
    n=urllib.parse.unquote(u.rsplit('/',1)[1]); n=unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode()
    return n
def popis(p):
    t=T[p['slug']]; url='detecha-'+p['slug']; o=[]
    if p.get('vydatnost_m2_kg') and p['slug'] not in ('detastop','detastop-koncentrat'):
        o.append('<div class="dt-calc" data-coverage="%s" data-layers="%s"></div>'%(p['vydatnost_m2_kg'],p['vrstvy'] or 1))
    o.append('<div class="dt-desc">')
    ap=[a.strip() for a in p['aplikace'].split(',')]; items=[]
    for a in ap:
        k=a.split(' (')[0]
        if k in IKONY:
            ic,lab=IKONY[k]
            items.append('<span class="dt-apply-i">'+('<img src="/user/documents/upload/detecha/%s.svg" alt="" width="40" height="40">'%ic if ic else '')+lab+'</span>')
    if items: o.append('<div class="dt-apply"><span class="dt-apply-l">Nanášení:</span>\n'+'\n'.join(items)+'\n</div>')
    for para in t['popis']: o.append('<p>'+E(para)+'</p>')
    o.append('<h2>Kde ho použijete</h2>\n<ul class="dt-uses">'+''.join('<li>'+E(x.strip().capitalize())+'</li>' for x in p['pouziti'].split(','))+'</ul>')
    o.append('<p>'+E(t['pouziti'])+'</p>')
    if t['pr']: o.append('<h2>Přednosti</h2>\n<ul class="dt-checks">\n'+'\n'.join('<li>'+E(x)+'</li>' for x in t['pr'])+'\n</ul>')
    rows=[('Spotřeba',p['spotreba']),('Ředidlo',p['redidlo']),('Balení',', '.join(p['baleni'])),('Odstíny',', '.join(p['odstiny'])),('Lesk',p['lesk'])]
    rows+= [tuple(x.split(': ',1)) for x in t['extra']]
    o.append('<h2>Technické údaje</h2>\n<table class="dt-params"><tbody>'+''.join('<tr><th>%s</th><td>%s</td></tr>'%(E(a),E(b)) for a,b in rows if b)+'</tbody></table>')
    if t['tip']: o.append('<div class="dt-tip"><h2>Detecha tip</h2>\n<p>'+E(t['tip'])+'</p>\n<p><strong>Víte, že 90 % úspěchu je dáno správnou přípravou podkladu?</strong> Postup najdete v technickém listu.</p></div>')
    docs=[d for d in p['docs'] if d[1].lower().endswith('.pdf')]
    o.append('<h2 id="ke-stazeni">Ke stažení</h2>\n<ul class="dt-files">\n'+'\n'.join('<li><a href="/user/documents/upload/dokumenty/%s/%s" target="_blank">%s (PDF)</a></li>'%(url,E(fname(u)),E(n)) for n,u in docs)+'\n</ul>')
    o.append('<!-- Bezpečnostní informace (CLP): doplnit podle bezpečnostního listu, viz Karbolineum extra -->')
    o.append('</div>')
    return '\n'.join(o)
out=[]
for p in D:
    if p['slug']=='karbolineum-extra': continue  # hotový ručně v Shoptetu
    h=popis(p); open('popisy/%s.html'%p['slug'],'w').write(h); out.append((p['slug'],len(h)))
json.dump({k:{'povrch':v[0],'typ-nateru':[v[1]],'kde-pouzit':v[2]} for k,v in FILTRY.items()},open('filtry.json','w'),ensure_ascii=False,indent=1)
print(out)
