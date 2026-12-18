# Katalog Detecha – podklady pro import do Shoptetu

- `sortiment-detecha.xlsx` – 20 produktů z detecha.cz/sortiment (list Produkty), 244 variant odstín × balení (list Varianty, žluté sloupce doplní Kvadrant: prodává ano/ne, kód POHODA, EAN, cena s DPH, hmotnost), 167 dokumentů a packshotů (list Dokumenty, sloupec „Název souboru ve Shoptetu“ = název bez diakritiky pro Správce souborů).
- `sortiment.json`, `texty.json` – zdrojová data stažená z detecha.cz 16. 12. 2026 (drobné jazykové opravy).
- `popisy/<produkt>.html` – hotové HTML popisy produktů ve stejné šabloně jako Karbolineum extra (kalkulačka, nanášení, kde použít, přednosti, technické údaje, Detecha tip, ke stažení). Bezpečnostní informace (CLP) je potřeba doplnit z bezpečnostních listů.
- `filtry.json` – hodnoty filtrů Povrch / Typ nátěru / Kde použít pro každý produkt (kódy odpovídají parametrům pro filtrování v Shoptetu).
- `build-pdp.py` – z `tipy-detecha.json` a `reference-detecha.json` sestaví `data/pdp.json` (tipy a reference na detailu produktu).

Dokumenty se nahrávají do Správce souborů do složky `dokumenty/detecha-<produkt>/`, packshoty přímo k produktu.

## Produkty v Shoptetu (16. 12. 2026)
- Všech 20 produktů je založeno a viditelných. GUIDy: `guids.txt` (Karbolineum extra = 0215f2b1-f8be-11f1-b842-bc241150510f).
- Ceny jsou PROVIZORNÍ (`ceny.json`, zdroj Barvárna, chybějící balení dopočítaná z Heureky / odhad). Kódy `TEST-…` se před napojením POHODY přepíšou na finální kódy a EANy přes API (product_update newCode + ean), URL zůstávají.
- Odhadnuté ceny: Aluna 2 kg, Ekoban 2,5 a 15 kg, Ekoban forte 15 kg, Ekoban forte plus 2,5 kg, Epoxyban 2,5 a 5 kg.
- Chybí: Karbolineum extra 50 a 160 kg sud (bez zdroje ceny; přes MCP nejde přidat variantu s cenou).
- `shoptet-payloady.json` = přesně to, co šlo do product_create (popisy, SEO, filtry, štítky, varianty).
