# Score-attack arena / Aréna na skóre

[Practice guide · Praktický sprievodca](https://xmikuskad.github.io/godot-tutorial/#checkpoint-01) · [Assets / Podklady](assets/) · [Provenance / Pôvod](CREDITS.md)

[Godot 4.7 references / Dokumentácia](../../docs/learning/research/score-arena-node-references.md) · [Concept / Návrh](../../site/assets/score-arena-concept.png) · [OpenAI image_gen, 2026-12-13 – original prompt / pôvodné zadanie](CREDITS.md#original-prompt--pôvodné-zadanie)

## English

Use the illustration for contrast and spacing. Choose your own layout and keep one active diamond even though the sketch shows two.

Build your own one-screen Windows game in Godot 4 with GDScript. Open the first project guide above the three pitches for the exercises. Start a blank project in a separate folder and copy in the five assets. The ZIP on the site contains the same files plus credits.

- [ ] **Design** — Draw the start, running and result screens. Arrows or WASD move. Enter starts or retries. One diamond gives one point. One enemy contact ends the run. Keep only a session best.
- [ ] **Prepare** — Preview the sprites on dark blue and listen to both cues. Keep the provenance record.
- [ ] **Compose** — Set Main (Node2D) as the main scene. Place Player (CharacterBody2D) under World, with Sprite2D and CollisionShape2D children. Find the instance in Remote.
- [ ] **Move** — In `_physics_process()`, scale `Input.get_vector()` by speed, assign `velocity` and call `move_and_slide()`. Compare diagonal and horizontal speed.
- [ ] **Collect** — Connect `Area2D.body_entered` on a shaped pickup. Check the player layer against the mask. Award one point, update `Label.text` and retire the pickup with `queue_free()`.
- [ ] **Spawn** — On `Timer.timeout`, use `PackedScene.instantiate()` and `Node.add_child()` for a straight-line enemy. Shorten `wait_time` to a minimum. Use `VisibleOnScreenNotifier2D.screen_exited` for cleanup. Stop the timer on defeat.
- [ ] **Restart** — Reset World in place or use `SceneTree.reload_current_scene()` with the session best stored outside Main. Anchor score and best labels under CanvasLayer → Control.
- [ ] **Test** — Trace one bug with a breakpoint. Replay three times. No extra points, stale enemies or accelerated starts.
- [ ] **Polish** — Signal incoming enemies at the edge. Reinforce pickups and defeat with distinct sights and sounds.
- [ ] **Ship locally** — Extract a Windows release ZIP elsewhere. Test from launch through replay. Record one lesson for the later tutorial.

When stuck, describe the stage, expected behaviour and observation. Ask for direction first, then options, then a targeted editor check. Ask explicitly for a small code example only if needed.

## Slovenčina

Pri voľbe kontrastu a rozostupov sa inšpiruj obrázkom. Zvoľ vlastné rozloženie a použi jeden aktívny kosoštvorec, hoci na náčrte sú dva.

Vytvor vlastnú hru na jednu obrazovku pre Windows v Godote 4 s GDScriptom. Úlohy nájdeš v sprievodcovi nad tromi námetmi. Založ prázdny projekt v samostatnom priečinku a skopíruj doň päť podkladov. ZIP na webe obsahuje tie isté súbory aj záznam o pôvode.

- [ ] **Návrh** — Načrtni úvod, hru a výsledok. Šípkami alebo WASD sa hýbeš, Enter spúšťa ďalší pokus. Jeden kosoštvorec pridá bod, dotyk nepriateľa ukončí pokus. Rekord platí len do vypnutia.
- [ ] **Príprava** — Pozri si grafiku na tmavomodrom pozadí a vypočuj si oba zvuky. Odlož si záznam o pôvode.
- [ ] **Scény** — Nastav Main (Node2D) ako hlavnú scénu. Pod World vlož Player (CharacterBody2D) s deťmi Sprite2D a CollisionShape2D. Nájdi inštanciu v Remote.
- [ ] **Pohyb** — V `_physics_process()` vynásob výsledok `Input.get_vector()` rýchlosťou, priraď ho do `velocity` a zavolaj `move_and_slide()`. Porovnaj rýchlosť po uhlopriečke a vodorovne.
- [ ] **Zber** — Pripoj `Area2D.body_entered` predmetu s kolíznym tvarom. Porovnaj vrstvu hráča s maskou. Pridaj bod, uprav `Label.text` a odstráň predmet cez `queue_free()`.
- [ ] **Nepriatelia** — Pri `Timer.timeout` použi `PackedScene.instantiate()` a `Node.add_child()` pre nepriateľa s priamym pohybom. Skracuj `wait_time` po minimum. Pri `VisibleOnScreenNotifier2D.screen_exited` odstráň nepriateľa. Po prehre zastav časovač.
- [ ] **Reštart** — Obnov World na mieste alebo použi `SceneTree.reload_current_scene()` a ulož rekord mimo Main. Ukotvi skóre a rekord pod CanvasLayer → Control.
- [ ] **Test** — Vystopuj chybu cez bod prerušenia. Trikrát zopakuj hru. Over, že nezostali body navyše, starí nepriatelia ani zrýchlené tempo.
- [ ] **Doladenie** — Naznač príchod nepriateľov na okraji. Zber a prehru odlíš obrazom aj zvukom.
- [ ] **Lokálny export** — Rozbaľ ZIP pre Windows inde. Otestuj hru od štartu po reštart. Zapíš jeden poznatok pre budúci návod.

Ak uviazneš, opíš krok, očakávanie a pozorovanie. Najprv žiadaj nasmerovanie, potom možnosti a následne konkrétnu kontrolu v editore. Krátku ukážku kódu si výslovne vypýtaj až podľa potreby.

## Rebuild / Obnova balíka

Run / Spusti `python projects/score-attack-arena/build_pack.py` → `site/arena.zip`.
