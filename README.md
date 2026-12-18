# Detecha e-shop – vlastní vzhled a skripty (Shoptet, šablona Disco)

- `detecha.css` – vlastní styly podle schváleného návrhu
- `detecha.js` – vlastní skripty (bloky titulky, patička, odstíny jako dlaždice, balení jako tlačítka, záložka Ke stažení, kalkulačka spotřeby, Poradna)

Shoptet soubory načítá přes jsDelivr z konkrétního commitu
(Vzhled a obsah → Editor → HTML kód, poslední řádek záhlaví a zápatí):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@<commit>/detecha.css">
<script src="https://cdn.jsdelivr.net/gh/detecha-eshop/shoptet@<commit>/detecha.js" defer></script>
```

## Jak nasadit změnu
1. Upravit `detecha.css` / `detecha.js` a uložit (commit) do větve `main`.
2. V Shoptetu v obou řádcích přepsat `<commit>` na nový (celý 40znakový kód commitu) a Uložit.

Větev `@main` se nepoužívá: jsDelivr ji drží v cache i po vyčištění, změny se pak neprojeví.

## Kontroly
`node qa/rules-check.js` (mezera nad patičkou, velikost písma, e-mail, odkazy) a `node qa/wrap-check.js` (zalomení textů). Vypíšou jen porušení a skončí chybou, když nějaké najdou.
Přepínače: `--web=<adresa>`, `--cesty=/,/kosik/`, `--kod=<složka>` (místní `detecha.css` a `detecha.js` místo nasazených).

## Co je nastavené v Shoptetu (ne v kódu)
- Produkty → Titulní strana: skupina „Doporučujeme“ (max. 4 produkty), skupina „Akční zboží“ prázdná.
- Příznaky (Nastavení → Produkty → Parametry a příznaky → Příznaky): Atest SZÚ (custom2), Syntetická (custom3), Vodou ředitelná (vodou-reditelna). Barvy štítků určuje `detecha.css`.
- Uvítací text titulky je skrytý, nadpis H1 je v úvodním pruhu (hero) z `detecha.js`. Hero je zástupný, nahradí ho banner od grafika.

## Konvence pro obsah (Správce souborů v Shoptetu)
- Obrázky odstínů: `odstiny/<url-produktu>/<odstin-bez-diakritiky>.jpg`
- Dokumenty: `dokumenty/<url-produktu>/<soubor>.pdf`
- Kalkulačka: v popisu produktu `<div class="dt-calc" data-coverage="6.7" data-layers="2"></div>` (vydatnost m² z 1 kg na vrstvu)

## Pojmenování souborů (SEO)
Každý soubor nahraný do e-shopu (PDF, obrázek) se jmenuje `detecha-<produkt>-<co-to-je>.<přípona>`: malá písmena, bez diakritiky, slova oddělená pomlčkou. Příklad: `dokumenty/detecha-izoban/detecha-izoban-technicky-list.pdf`. Prosinec 2026: všech 127 dokumentů přejmenováno a odkazy v popisech přepsány.

## Kde je co pro SEO/GEO
- Meta title a description: produkty, kategorie, stránky, články i rubrika Poradna (v adminu, záložka Pokročilé / SEO).
- llms.txt: Vzhled a obsah → Editor → HTML kód → llms.txt (odkazy jsou relativní, po změně domény není potřeba upravovat).
- Strukturovaná data: Shoptet sám (produkty, drobečková navigace, články) + `detecha.js` (výrobce, prodávající, web, FAQ z bloků .dt-faq).
- robots.txt: v trialu Shoptet blokuje vše; po spuštění ostré verze zkontrolovat, že je web indexovatelný.
