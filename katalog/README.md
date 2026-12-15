# Katalog Detecha – podklady pro import do Shoptetu

- `sortiment-detecha.xlsx` – 20 produktů z detecha.cz/sortiment (list Produkty), 244 variant odstín × balení (list Varianty, žluté sloupce doplní Kvadrant: prodává ano/ne, kód POHODA, EAN, cena s DPH, hmotnost), 167 dokumentů a packshotů (list Dokumenty, sloupec „Název souboru ve Shoptetu“ = název bez diakritiky pro Správce souborů).
- `sortiment.json`, `texty.json` – zdrojová data stažená z detecha.cz 16. 12. 2026 (drobné jazykové opravy).
- `popisy/<produkt>.html` – hotové HTML popisy produktů ve stejné šabloně jako Karbolineum extra (kalkulačka, nanášení, kde použít, přednosti, technické údaje, Detecha tip, ke stažení). Bezpečnostní informace (CLP) je potřeba doplnit z bezpečnostních listů.
- `filtry.json` – hodnoty filtrů Povrch / Typ nátěru / Kde použít pro každý produkt (kódy odpovídají parametrům pro filtrování v Shoptetu).
- `generuj.py` – vygeneruje popisy a filtry znovu (`python3 generuj.py`).

Dokumenty se nahrávají do Správce souborů do složky `dokumenty/detecha-<produkt>/`, packshoty přímo k produktu.
