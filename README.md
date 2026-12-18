# 🐝 Čebelja pot – animacija v labirintu

Čebelico vodi skozi labirint velikosti **30 × 30 polj** do cveta na spodnjem robu. Za seboj pušča zlato sled, ki se ob vračanju iz slepe ulice skrajša. Če želiš videti rešitev, lahko vklopiš samodejno animacijo.

Projekt je nastal pri šolski nalogi *Izdelava animacije v labirintu*. Cilj naloge je bil prikazati premikanje objekta od vhoda do izhoda in sproti obarvati prepotovano pot.

## Zagon

1. Prenesi repozitorij prek **Code → Download ZIP** in razširi arhiv.
2. V brskalniku odpri [index.html](index.html).
3. Izberi **Igraj sam** ali **Animacija**.

Igra deluje brez internetne povezave. Vse datoteke naj ostanejo v isti mapi.

## Igraj sam

En pritisk čebelico premakne do naslednjega ovinka, križišča ali slepe ulice. Med letom lahko že izbereš naslednjo smer. Števec beleži vsako prepotovano polje, tudi ko se vračaš.

| Smer | Puščice | WASD |
| --- | :---: | :---: |
| Gor | ↑ | W |
| Levo | ← | A |
| Dol | ↓ | S |
| Desno | → | D |

Na telefonu ali tablici uporabi smerne gumbe pod labirintom. Z gumbom **↶** se vrneš na začetek in ponastaviš števec.

## Animacija

Klikni **Začni** in spremljaj let do cveta. Z drsnikom lahko med letom spreminjaš hitrost od **0,5× do 4×**. Napredek je prikazan v odstotkih. Animacijo lahko začasno ustaviš, nadaljuješ ali po prihodu na cilj ponoviš.

## Kako deluje

Labirint je ustvarjen na strani [Maze Generator](https://www.mazegenerator.net/) in izvožen z možnostjo **SVG (with solution)**. Stene in rešitev iz izvoza so vključene neposredno v HTML.

- **Stene** so zapisane z elementi SVG `<line>`. JavaScript iz njihovih koordinat določi, med katerimi sosednjimi polji lahko čebelica leti.
- **Rešitev** je zapisana z elementom `<polyline>`. Med animacijo JavaScript s funkcijo `getPointAtLength()` izračuna položaj čebelice in do iste točke obarva sled.
- **Gibanje** v obeh načinih uporablja `requestAnimationFrame()` za gladko premikanje.

## Datoteke

| Datoteka | Vsebina |
| --- | --- |
| [index.html](index.html) | Struktura strani, gumbi in vgrajeni labirint SVG |
| [style.css](style.css) | Barve, postavitev in prilagoditve za manjše zaslone |
| [igra.js](igra.js) | Animacija, ročno upravljanje, preverjanje prehodov in štetje korakov |
| [labirint.svg](labirint.svg) | Izvirni izvoz labirinta z rešitvijo |
| [cebelica.svg](cebelica.svg) | Ikona zavihka brskalnika |
| [satje.svg](satje.svg) in [travnik.svg](travnik.svg) | Vzorec satovja in cvetoči travnik v ozadju |

## Avtor

Nejc Bajda
