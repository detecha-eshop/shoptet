# Detecha e-shop – vlastní vzhled a skripty (Shoptet, šablona Disco)

- `detecha.css` – vlastní styly podle schváleného návrhu
- `detecha.js` – vlastní skripty (bloky titulky, patička, odstíny jako dlaždice, balení jako tlačítka, záložka Ke stažení, kalkulačka spotřeby, Poradna)

Shoptet soubory načítá přes jsDelivr z větve `main`
(Vzhled a obsah → Editor → HTML kód):

Záhlaví:
```html
<script>(function(){var v=/dtnocache/.test(location.search)?Date.now():Math.floor(Date.now()/6e5);document.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@main/detecha.css?v='+v+'">');})();</script>
```

Zápatí:
```html
<script>(function(){var v=/dtnocache/.test(location.search)?Date.now():Math.floor(Date.now()/6e5);var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@main/detecha.js?v='+v;document.body.appendChild(s);})();</script>
```

## Jak nasadit změnu
1. Upravit `detecha.css` / `detecha.js` a uložit (commit) do větve `main`.
2. Otevřít v prohlížeči (vyčistí cache jsDelivr):
   - https://purge.jsdelivr.net/gh/detecha-eshop/shoptet@main/detecha.css
   - https://purge.jsdelivr.net/gh/detecha-eshop/shoptet@main/detecha.js
3. Zákazníkům se změna projeví do 10 minut. Hned ji uvidíte s parametrem `?dtnocache=1` v adrese.

V Shoptetu se při běžných změnách nic přepisovat nemusí.

Ladění: `?dtdebug=<css selektor>` vypíše HTML daného prvku na začátek stránky.

## Konvence pro obsah (Správce souborů v Shoptetu)
- Obrázky odstínů: `odstiny/<url-produktu>/<odstin-bez-diakritiky>.jpg`
- Dokumenty: `dokumenty/<url-produktu>/<soubor>.pdf`
- Kalkulačka: v popisu produktu `<div class="dt-calc" data-coverage="6.7" data-layers="2"></div>` (vydatnost m² z 1 kg na vrstvu)
