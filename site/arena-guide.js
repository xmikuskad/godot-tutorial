const stages = [
  {
    title: { en: "Plan the run", sk: "Naplánuj pokus" },
    practice: {
      en: "Draw Main (Node2D) above World and HUD. Give Main three states — waiting, playing and finished. For each state, mark whether Enter, movement and scoring are allowed. Which values must the HUD read when a run ends?",
      sk: "Nakresli Main (Node2D) nad World a HUD. Priraď Main tri stavy — čakanie, hra a koniec. Pri každom označ, či povoľuje Enter, pohyb a bodovanie. Ktoré hodnoty potrebuje HUD pri prehre?",
    },
    docs: [
      ["tutorials/best_practices/scene_organization", "Scene organization", "Usporiadanie scén"],
      ["classes/class_node2d", "Node2D"],
    ],
    en: "Sketch one screen. Start with Enter, dodge straight-line enemies, collect one diamond at a time for +1. Contact ends the run. Show score, session best and replay. Leave upgrades and disk saves out.",
    sk: "Načrtni jednu obrazovku. Enter spustí hru, vyhýbaj sa nepriateľom letiacim priamo a zbieraj po jednom kosoštvorci za bod. Dotyk ukončí pokus. Zobraz skóre, rekord relácie a možnosť hrať znova. Vynechaj vylepšenia aj zápis na disk.",
  },
  {
    title: { en: "Build the scene tree", sk: "Zostav strom scén" },
    practice: {
      en: "Set Main.tscn as the main scene in Godot 4.7. Under World (Node2D), place Player (CharacterBody2D) with Sprite2D for the arrow and CollisionShape2D for contact. Assign a shape resource. Save Player separately. Run the project and check that moving Player leaves World in place.",
      sk: "V Godote 4.7 nastav Main.tscn ako hlavnú scénu. Pod World (Node2D) vlož Player (CharacterBody2D). Pridaj mu Sprite2D pre šípku a CollisionShape2D na detekciu dotyku. Priraď mu tvar. Ulož Player samostatne. Spusti projekt a over, že pri pohybe hráča zostáva World na mieste.",
    },
    docs: [
      ["getting_started/step_by_step/nodes_and_scenes", "Nodes and scenes", "Uzly a scény"],
      ["classes/class_node", "Node"],
      ["classes/class_characterbody2d", "CharacterBody2D"],
      ["classes/class_sprite2d", "Sprite2D"],
      ["classes/class_collisionshape2d", "CollisionShape2D"],
    ],
    en: "Create a Godot 4 project. Copy the three SVGs and two WAVs into res://assets/ and keep CREDITS.md. Compose the arena from reusable scenes. Find the player instance in the Remote tree and explain which scene saves its children.",
    sk: "Vytvor projekt v Godote 4. Skopíruj tri SVG a dva WAV do res://assets/ a odlož si CREDITS.md. Poskladaj arénu zo scén. V strome Remote nájdi inštanciu hráča a vysvetli, do ktorej scény sa uložia jej deti.",
  },
  {
    title: { en: "Move in physics ticks", sk: "Pohyb vo fyzikálnych krokoch" },
    practice: {
      en: "Set CharacterBody2D.motion_mode to Floating for top-down play. In _physics_process(), pass left, right, up and down actions in that order to Input.get_vector(). Multiply the direction by speed to set velocity in pixels per second. Call move_and_slide() once per tick. It already accounts for delta.",
      sk: "Na pohľad zhora nastav CharacterBody2D.motion_mode na Floating. V _physics_process() odovzdaj Input.get_vector() akcie v poradí vľavo, vpravo, hore, dole. Smer vynásob rýchlosťou a výsledok priraď do velocity v pixeloch za sekundu. Raz za krok zavolaj move_and_slide(). Čas delta už zohľadňuje.",
    },
    docs: [
      ["classes/class_characterbody2d", "CharacterBody2D"],
      ["classes/class_input", "Input"],
    ],
    en: "Map arrows and WASD to four actions in Input Map. Practise typed GDScript by exposing speed in the Inspector. Check that diagonal movement gives no advantage and the entire player stays inside at every corner.",
    sk: "V Input Map priraď šípky a WASD štyrom akciám. Precvič si typy v GDScripte a sprístupni rýchlosť v Inspectore. Over, že pohyb po uhlopriečke nie je rýchlejší a hráč zostane celý vnútri aj v rohoch.",
  },
  {
    title: { en: "Trace a point", sk: "Sleduj cestu bodu" },
    practice: {
      en: "Give Pickup (Area2D) a CollisionShape2D and enable monitoring. Set collision_mask to include the player’s collision_layer. Connect body_entered(body) and verify the body is Player. Notify Main once, then call queue_free() on Pickup. Main updates the score and Label.text. Schedule the replacement with Node.call_deferred() so it runs after the physics callback.",
      sk: "Pridaj do Pickup (Area2D) uzol CollisionShape2D a zapni monitoring. Do collision_mask zahrň hráčovu collision_layer. Pripoj body_entered(body) a over, že telo je Player. Raz oznám zber uzlu Main a na predmete zavolaj queue_free(). Main upraví skóre aj Label.text. Náhradu naplánuj cez Node.call_deferred(), aby sa pridala po fyzikálnom volaní.",
    },
    docs: [
      ["classes/class_area2d", "Area2D"],
      ["classes/class_collisionobject2d", "CollisionObject2D"],
      ["classes/class_collisionshape2d", "CollisionShape2D"],
      ["classes/class_node", "Node"],
      ["classes/class_label", "Label"],
      ["getting_started/step_by_step/signals", "Signals", "Signály"],
    ],
    en: "Start with one stationary pickup. Trace its overlap signal to whoever owns the score, then to the HUD. One contact must give one point and one new reachable pickup away from the player. Enemies cannot score.",
    sk: "Začni jedným nehybným predmetom. Sleduj signál prekrytia až k správcovi skóre a potom k HUD. Po dotyku pribudne práve jeden bod a nový dostupný predmet mimo hráča. Nepriateľ nezbiera body.",
  },
  {
    title: { en: "Spawn and retire enemies", sk: "Vytváraj a odstraňuj nepriateľov" },
    practice: {
      en: "On Enter, start() a repeating Timer under Main. Each Timer.timeout creates one Enemy (Area2D) via PackedScene.instantiate(). Use Node.add_child() on World to put it in play. Reduce wait_time for later waves. On player contact call stop() on the timer. Fit a VisibleOnScreenNotifier2D to Enemy and connect screen_exited to queue_free() on Enemy after it crosses the screen.",
      sk: "Po stlačení Enter spusti opakovaný Timer pod Main pomocou start(). Pri každom signále Timer.timeout vytvor Enemy (Area2D) cez PackedScene.instantiate(). Pridaj ho pod World cez Node.add_child(). Pre ďalšie vlny skráť wait_time. Pri dotyku s hráčom zavolaj na časovači stop(). Prispôsob VisibleOnScreenNotifier2D nepriateľovi a po prelete obrazovkou cez screen_exited zavolaj queue_free() na Enemy.",
    },
    docs: [
      ["classes/class_timer", "Timer"],
      ["classes/class_packedscene", "PackedScene"],
      ["classes/class_node", "Node"],
      ["classes/class_visibleonscreennotifier2d", "VisibleOnScreenNotifier2D"],
      ["classes/class_area2d", "Area2D"],
    ],
    en: "Send enemies across the arena from its edges. Shorten the spawn interval down to a chosen minimum. Verify that enemies leaving the screen disappear and a hit freezes scoring and spawning until replay.",
    sk: "Vysielaj nepriateľov z okrajov cez arénu. Skracuj interval po zvolené minimum. Over, že nepriatelia mimo obrazovky zmiznú a po zásahu až do ďalšieho pokusu nepribúdajú body ani nepriatelia.",
  },
  {
    title: { en: "Restart and debug", sk: "Reštartuj a laď" },
    practice: {
      en: "SceneTree.reload_current_scene() replaces Main. Keep the best outside it if you choose this route. Alternatively, reset the children of World and restore Timer.wait_time in Main. In the Debugger, follow the first error’s stack trace. Compare the body at your breakpoint with Player in Remote.",
      sk: "SceneTree.reload_current_scene() nahradí Main. Pri tejto voľbe uchovaj rekord mimo neho. Druhá možnosť je obnoviť deti World a v Main vrátiť pôvodné Timer.wait_time. V paneli Debugger sleduj zásobník volaní prvej chyby. Porovnaj telo v bode prerušenia s hráčom v Remote.",
    },
    docs: [
      ["classes/class_scenetree", "SceneTree"],
      ["tutorials/scripting/debug/debugger_panel", "Debugger", "Debugger"],
    ],
    en: "Test three runs with Enter to replay. Before start nothing moves. Each retry restores the initial pace and zero score, clears old enemies and keeps the best. Trace one bug with a breakpoint. If needed, deliberately break a collision mask, diagnose it and restore it.",
    sk: "Otestuj tri pokusy s reštartom cez Enter. Pred štartom sa nič nehýbe. Reštart obnoví pôvodné tempo, vynuluje skóre, odstráni nepriateľov a zachová rekord. Vystopuj chybu cez bod prerušenia. Ak treba, zámerne pokaz kolíznu masku, nájdi príčinu a oprav ju.",
  },
  {
    title: { en: "Anchor the HUD and add cues", sk: "Ukotvi HUD a pridaj odozvu" },
    practice: {
      en: "Put a full-size Control under CanvasLayer above the world. Anchor one Label to each top corner for score and best. Resize the window and check the offsets. Assign each cue to an AudioStreamPlayer under Main so play() can finish after the pickup disappears.",
      sk: "Pod CanvasLayer nad svetom pridaj Control na celú obrazovku. Do horných rohov ukotvi po jednom Label pre skóre a rekord. Zmeň veľkosť okna a over odsadenie. Každý zvuk priraď uzlu AudioStreamPlayer pod Main, aby po play() doznel aj po zmiznutí predmetu.",
    },
    docs: [
      ["classes/class_canvaslayer", "CanvasLayer"],
      ["classes/class_control", "Control"],
      ["classes/class_label", "Label"],
      ["classes/class_audiostreamplayer", "AudioStreamPlayer"],
    ],
    en: "On a dark background, warn at the entry edge and flash the score. Play pickup.wav on collection and hit.wav on defeat. Can you distinguish all three shapes and both events with audio muted?",
    sk: "Na tmavom pozadí naznač vstup nepriateľa na okraji a pri zbere rozblikaj skóre. Pri zbere prehraj pickup.wav a pri prehre hit.wav. Rozoznáš všetky tri tvary a obe udalosti aj bez zvuku?",
  },
  {
    title: { en: "Export and test", sk: "Exportuj a otestuj" },
    practice: {
      en: "In Project → Export add a Windows Desktop preset. Use Export Project with Export With Debug disabled. Keep any separate .pck beside the .exe. Launch the extracted executable and confirm Main opens in the waiting state.",
      sk: "V Project → Export pridaj profil Windows Desktop. Vyber Export Project a vypni Export With Debug. Prípadný samostatný .pck nechaj pri .exe. Spusti rozbalený program a over, že Main začína v stave čakania.",
    },
    docs: [
      ["tutorials/export/exporting_projects", "Export projects", "Export projektov"],
      ["tutorials/export/exporting_for_windows", "Windows"],
    ],
    en: "Install matching export templates. Export a Windows Desktop release and zip all output files. Extract elsewhere and test startup, window resizing, controls, sound, defeat and replay outside Godot. Note one debugger finding and what you can now repeat unaided.",
    sk: "Nainštaluj zodpovedajúce exportné šablóny. Exportuj verziu pre Windows Desktop bez ladenia a zabaľ všetky výstupy do ZIP. Rozbaľ inde a mimo Godotu over štart, zmenu veľkosti okna, ovládanie, zvuk, prehru a reštart. Zapíš jeden poznatok z ladenia a čo už zvládneš bez pomoci.",
  },
];

export function mountArenaGuide(projectChoices, localize) {
  const guide = document.createElement("section");
  guide.className = "arena-guide";
  const heading = document.createElement("h3");
  localize(heading, {
    en: "Your main learning path · Score-attack arena",
    sk: "Tvoja hlavná cesta učenia · Aréna na skóre",
  });
  const introduction = document.createElement("p");
  localize(introduction, {
    en: "Build this game yourself, one checkpoint at a time. All eight practice stages are listed here. The other project ideas below are optional alternatives.",
    sk: "Túto hru si vytvoríš sám, krok za krokom. Tu nájdeš všetkých osem praktických etáp. Ostatné námety nižšie sú voliteľné alternatívy.",
  });
  const pack = document.createElement("a");
  pack.href = "./arena.zip";
  pack.download = "arena.zip";
  localize(pack, {
    en: "Download sprites, sounds and credits (ZIP)",
    sk: "Stiahnuť grafiku, zvuky a pôvod súborov (ZIP)",
  });
  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = "./assets/score-arena-concept.png";
  image.loading = "lazy";
  image.width = 1672;
  image.height = 941;
  localize(image, {
    en: "A cyan arrow between two gold diamonds and a spiked coral eye in a navy arena. Score 04, best 09.",
    sk: "Tyrkysová šípka medzi dvoma zlatými kosoštvorcami a koralovým okom s ostňami v tmavomodrej aréne. Skóre 04, rekord 09.",
  }, "alt");
  const caption = document.createElement("figcaption");
  localize(caption, {
    en: "Illustrative visual target. Use the contrast and spacing as inspiration. Your layout can differ. It depicts two pickups for visual reference; the exercise rules use one active diamond at a time.",
    sk: "Ilustračný návrh. Inšpiruj sa kontrastom a rozostupmi. Rozloženie si zvoľ sám. Sú na ňom dva predmety pre predstavu; pravidlá cvičenia používajú vždy iba jeden aktívny kosoštvorec.",
  });
  figure.append(image, caption);
  const steps = document.createElement("ol");
  steps.className = "publishing-steps";
  for (const [index, stage] of stages.entries()) {
    const item = document.createElement("li");
    const task = document.createElement("span");
    localize(task, stage);
    const heading = document.createElement("h3");
    localize(heading, stage.title);
    const instructions = document.createElement("p");
    localize(instructions, stage.practice);
    const references = document.createElement("div");
    references.className = "references";
    references.append("Godot 4.7");
    for (const [path, en, sk = en] of stage.docs) {
      const link = document.createElement("a");
      link.href = `https://docs.godotengine.org/en/4.7/${path}.html`;
      localize(link, { en, sk });
      references.append(" · ", link);
    }
    item.append(heading, task, instructions, references);
    let parent = item;
    for (const [level, label] of tiers.entries()) {
      const reveal = document.createElement("details");
      const heading = document.createElement("summary");
      const body = document.createElement("p");
      localize(heading, label);
      localize(body, help[index][level]);
      reveal.append(heading, body);
      parent.append(reveal);
      parent = reveal;
    }
    steps.append(item);
  }
  const hints = document.createElement("details");
  const title = document.createElement("summary");
  localize(title, { en: "How to ask for a hint", sk: "Ako si vypýtať nápovedu" });
  const note = document.createElement("p");
  localize(note, {
    en: "Share the stage, expected result and what you saw. First ask where to look. Next ask for two approaches and their trade-offs. Then ask for one editor or debugger check. Only request a small GDScript example explicitly if you still need it.",
    sk: "Uveď krok, očakávaný výsledok a čo sa stalo. Najprv sa opýtaj, kam sa pozrieť. Potom si vypýtaj dva prístupy a ich výhody a nevýhody. Ďalej žiadaj jednu kontrolu v editore alebo debuggeri. Až keď ju potrebuješ, výslovne si vypýtaj krátku ukážku v GDScripte.",
  });
  hints.append(title, note);
  guide.append(heading, introduction, pack, figure, steps, hints);
  projectChoices.before(guide);
}

const tiers = [
  { en: "Hint", sk: "Nápoveda" },
  { en: "Compare approaches", sk: "Porovnanie prístupov" },
  { en: "Spoiler · Diagnostic check", sk: "Spojler · Kontrola" },
];

const help = [
  [
    { en: "What survives replay?", sk: "Čo prežije reštart?" },
    { en: "Draw screens for visual clarity or a transition table to catch invalid inputs.", sk: "Nákresy ukážu rozloženie, tabuľka prechodov odhalí neplatné vstupy." },
    { en: "Walk through scores 4 then 2. Expect a result of 2 and a best of 4. Enter during play should do nothing.", sk: "Prejdi si skóre 4 a potom 2. Výsledok má byť 2 a rekord 4. Enter počas hry nič neurobí." },
  ],
  [
    { en: "Which parts need an independent test?", sk: "Ktoré časti chceš testovať samostatne?" },
    { en: "Local children simplify one-off scenery. Separate scenes let you preview and reuse actors.", sk: "Lokálne deti stačia na jednorazovú kulisu. Samostatné scény postáv môžeš prezerať aj opakovane používať." },
    { en: "Compare the saved player scene with its Remote instance. A runtime parent controls lifetime, while ownership determines what gets packed when saving.", sk: "Porovnaj uloženú scénu hráča s inštanciou v Remote. Rodič riadi životnosť, vlastník určuje, čo sa pri uložení zabalí do scény." },
  ],
  [
    { en: "Compare input length along an axis and diagonally.", sk: "Porovnaj dĺžku vstupu po osi a po uhlopriečke." },
    { en: "A vector action helper handles diagonals. Combining axes manually gives control over each axis but needs a length limit.", sk: "Vektorová pomocná funkcia ošetrí uhlopriečky. Ručné skladanie osí dáva väčšiu kontrolu, no treba obmedziť dĺžku." },
    { en: "Inspect speed in the physics callback. At a corner, check the sprite’s half-size against the distance from its centre to each edge.", sk: "Skontroluj rýchlosť vo fyzikálnom kroku. V rohu porovnaj polovicu rozmerov grafiky so vzdialenosťou stredu od okrajov." },
  ],
  [
    { en: "Who detects contact and who awards points?", sk: "Kto zistí dotyk a kto pridelí bod?" },
    { en: "Connect a fixed pickup in the editor for visibility or connect each new instance at runtime for flexible spawning.", sk: "Pevný predmet prepoj prehľadne v editore alebo pri pružnejšom vytváraní pripájaj nové inštancie za behu." },
    { en: "Show collision shapes. Check that the pickup mask sees the player layer, then break at the overlap receiver. Count calls before checking the HUD.", sk: "Zobraz kolízne tvary. Over, či maska predmetu vidí vrstvu hráča. Zastav sa v prijímači signálu a pred kontrolou HUD spočítaj volania." },
  ],
  [
    { en: "Separate arrival frequency from travel speed.", sk: "Oddeľ frekvenciu príchodov od rýchlosti pohybu." },
    { en: "A Timer is easy to inspect. A physics countdown makes custom pacing easier but needs explicit time tracking.", sk: "Timer sa ľahko kontroluje. Odpočet vo fyzikálnom kroku uľahčí vlastné tempo, ale čas sleduješ ručne." },
    { en: "Watch enemy count in Remote. Check the interval floor and wait through one full interval after defeat to catch late arrivals.", sk: "V Remote sleduj počet nepriateľov. Over dolnú hranicu intervalu a po prehre počkaj celý interval, či ešte niekto nepríde." },
  ],
  [
    { en: "Which nodes belong to just one run?", sk: "Ktoré uzly patria iba jednému pokusu?" },
    { en: "Recreating a run scene simplifies cleanup but needs a persistent home for the best. Resetting in place keeps references but risks stale state.", sk: "Nová scéna pokusu zjednoduší čistenie, rekord však potrebuje trvalejšie miesto. Obnova na mieste zachová odkazy, no aj zabudnuté hodnoty." },
    { en: "Break at the first spawn of runs one and three. Compare interval, active timers and call stack for duplicate starts.", sk: "Zastav sa pri prvom nepriateľovi v prvom a treťom pokuse. Porovnaj interval, aktívne časovače a zásobník volaní pre prípad dvojitého štartu." },
  ],
  [
    { en: "Does the sound source outlive the pickup?", sk: "Prežije zdroj zvuku zber predmetu?" },
    { en: "An arena audio player survives cleanup but may interrupt a previous cue. Independent players allow overlap at the cost of cleanup.", sk: "Prehrávač arény prežije čistenie, ale môže prerušiť predošlý zvuk. Samostatné prehrávače umožnia súbeh, treba ich však odstrániť." },
    { en: "If the chime cuts off, watch the audio node in Remote during collection. Test the edge warning with sound muted.", sk: "Ak sa tón preruší, sleduj pri zbere zvukový uzol v Remote. Varovanie na okraji otestuj bez zvuku." },
  ],
  [
    { en: "What files would another player receive?", sk: "Aké súbory dostane iný hráč?" },
    { en: "A fresh folder catches missing files quickly. A second Windows account also reveals assumptions about user settings but takes more setup.", sk: "Nový priečinok rýchlo odhalí chýbajúce súbory. Druhý účet Windows preverí aj závislosť od nastavení, no vyžaduje viac prípravy." },
    { en: "If startup fails, compare the extracted folder with the export, including any separate PCK. Check the main scene and template version.", sk: "Ak štart zlyhá, porovnaj rozbalený priečinok s exportom vrátane prípadného PCK. Over hlavnú scénu a verziu šablón." },
  ],
];
