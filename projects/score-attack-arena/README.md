# Score-attack arena / Aréna na skóre

[Practice guide · Praktický sprievodca](https://xmikuskad.github.io/godot-tutorial/#checkpoint-01) · [Assets / Podklady](assets/) · [Provenance / Pôvod](CREDITS.md)

## English

Build your own one-screen Windows game in Godot 4 with GDScript. Open the first project guide above the three pitches for the exercises. Start a blank project in a separate folder and copy in the five assets. The ZIP on the site contains the same files plus credits.

- [ ] **Design** — Draw the start, running and result screens. Arrows or WASD move. Enter starts or retries. One diamond gives one point. One enemy contact ends the run. Keep only a session best.
- [ ] **Prepare** — Preview the sprites on dark blue and listen to both cues. Keep the provenance record.
- [ ] **Build** — Compose scenes, practise movement, then follow a pickup signal through to the HUD. Add one straight-line enemy type with increasingly frequent arrivals. Show the final score and best.
- [ ] **Test** — Trace one bug with a breakpoint. Replay three times. No extra points, stale enemies or accelerated starts.
- [ ] **Polish** — Signal incoming enemies at the edge. Reinforce pickups and defeat with distinct sights and sounds.
- [ ] **Ship locally** — Extract a Windows release ZIP elsewhere. Test from launch through replay. Record one lesson for the later tutorial.

When stuck, describe the stage, expected behaviour and observation. Ask for direction first, then options, then a targeted editor check. Ask explicitly for a small code example only if needed.

## Slovenčina

Vytvor vlastnú hru na jednu obrazovku pre Windows v Godote 4 s GDScriptom. Úlohy nájdeš v sprievodcovi nad tromi námetmi. Založ prázdny projekt v samostatnom priečinku a skopíruj doň päť podkladov. ZIP na webe obsahuje tie isté súbory aj záznam o pôvode.

- [ ] **Návrh** — Načrtni úvod, hru a výsledok. Šípkami alebo WASD sa hýbeš, Enter spúšťa ďalší pokus. Jeden kosoštvorec pridá bod, dotyk nepriateľa ukončí pokus. Rekord platí len do vypnutia.
- [ ] **Príprava** — Pozri si grafiku na tmavomodrom pozadí a vypočuj si oba zvuky. Odlož si záznam o pôvode.
- [ ] **Tvorba** — Poskladaj scény, precvič si pohyb a sleduj signál zberu až po HUD. Pridaj jeden typ nepriateľa s priamym pohybom a čoraz častejšími príchodmi. Zobraz výsledok a rekord.
- [ ] **Test** — Vystopuj chybu cez bod prerušenia. Trikrát zopakuj hru. Over, že nezostali body navyše, starí nepriatelia ani zrýchlené tempo.
- [ ] **Doladenie** — Naznač príchod nepriateľov na okraji. Zber a prehru odlíš obrazom aj zvukom.
- [ ] **Lokálny export** — Rozbaľ ZIP pre Windows inde. Otestuj hru od štartu po reštart. Zapíš jeden poznatok pre budúci návod.

Ak uviazneš, opíš krok, očakávanie a pozorovanie. Najprv žiadaj nasmerovanie, potom možnosti a následne konkrétnu kontrolu v editore. Krátku ukážku kódu si výslovne vypýtaj až podľa potreby.

## Rebuild / Obnova balíka

Run / Spusti `python projects/score-attack-arena/build_pack.py` → `site/arena.zip`.
