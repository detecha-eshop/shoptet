# Detecha e-shop – vlastní vzhled a skripty (Shoptet, šablona Disco)

- `detecha.css` – vlastní styly podle schváleného návrhu
- `detecha.js` – vlastní skripty (bloky titulky, patička, odstíny jako dlaždice, balení jako tlačítka, záložka Ke stažení, kalkulačka spotřeby, Poradna)

Shoptet soubory načítá přes jsDelivr z konkrétního commitu
(Vzhled a obsah → Editor → HTML kód):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@<commit>/detecha.css">
<script src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@<commit>/detecha.js" defer></script>
```

Po každé změně se v Shoptetu přepíše `<commit>` na nový.

## Konvence pro obsah (Správce souborů v Shoptetu)
- Obrázky odstínů: `odstiny/<url-produktu>/<odstin-bez-diakritiky>.jpg`
- Dokumenty: `dokumenty/<url-produktu>/<soubor>.pdf`
- Kalkulačka: v popisu produktu `<div class="dt-calc" data-coverage="6.7" data-layers="2"></div>` (vydatnost m² z 1 kg na vrstvu)
