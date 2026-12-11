function words(en, sk) {
  return { en, sk };
}

function example(projectId, en, sk) {
  return { projectId, text: words(en, sk) };
}

function explanation(kind, title, purpose, examples) {
  return { kind, title, purpose, examples };
}

export const checkpointExplainers = {
  "checkpoint-01": [
    explanation("concept", words("Signals", "Signály"), words(
      "A signal announces that something happened. Other parts of the scene can respond without the source needing to know which parts are listening.",
      "Signál oznámi, že sa niečo stalo. Ostatné časti scény môžu reagovať a zdroj nemusí vedieť, kto počúva."), [
      example("score-attack-arena", "A pickup can announce that it was collected, so the score and HUD can react to the same event.",
        "Predmet môže oznámiť, že ho hráč zdvihol. Na tú istú udalosť potom reaguje skóre aj HUD."),
      example("one-room-precision-platformer", "The key can announce collection without knowing which exit will unlock.",
        "Kľúč môže oznámiť, že ho hráč získal, bez toho, aby poznal východ, ktorý sa odomkne."),
      example("push-block-vault", "A plate can report that its occupancy changed so the room can check whether it should open.",
        "Doska môže oznámiť zmenu obsadenia, aby miestnosť vyhodnotila, či sa má otvoriť východ."),
    ]),
    explanation("pattern", words("Self-contained scenes", "Samostatné scény"), words(
      "Group the nodes, visuals, and rules for a small object in one scene. A parent can place instances and connect them to the level without depending on their internal node layout.",
      "Uzly, vizuál a pravidlá malého objektu zoskup do jednej scény. Nadradená scéna môže inštancie rozmiestniť a prepojiť s úrovňou bez závislosti od vnútorného rozloženia uzlov."), [
      example("score-attack-arena", "Test and tune an enemy on its own before adding several instances to a wave.",
        "Otestuj a dolaď samostatného nepriateľa, kým pridáš viacero jeho inštancií do vlny."),
      example("one-room-precision-platformer", "Keep a hazard's collision and feedback together so the room can place it more than once.",
        "Kolíziu pasce a jej odozvu drž spolu, aby sa tá istá pasca dala do miestnosti pridať viackrát."),
      example("push-block-vault", "A pressure plate can own its trigger area and animation and still work in several rooms.",
        "Tlaková doska môže spravovať vlastnú oblasť a animáciu a pritom fungovať vo viacerých miestnostiach."),
    ]),
  ],
  "checkpoint-02": [
    explanation("concept", words("Choosing a physics body", "Výber fyzikálneho telesa"), words(
      "Use CharacterBody2D for a character moved by your rules, RigidBody2D for an object moved by forces and contact, and StaticBody2D for solid level geometry that stays put.",
      "CharacterBody2D sa hodí pre postavu, ktorá sa pohybuje podľa tvojich pravidiel, RigidBody2D pre objekt ovplyvnený silami a kontaktom a StaticBody2D pre nepohyblivú pevnú geometriu úrovne."), [
      example("one-thumb-sky-climber", "The player needs predictable steering and landing behavior as they jump between platforms.",
        "Hráč pri skákaní medzi plošinami potrebuje predvídateľné smerovanie a dopady."),
      example("night-shift-courier", "The courier needs controlled acceleration and reliable collisions along tight delivery routes.",
        "Kuriér potrebuje riadené zrýchlenie a spoľahlivé kolízie na úzkych uliciach."),
      example("pocket-pinball-table", "Let forces and collisions determine the ball's bounce so it reacts naturally to bumpers.",
        "Odrazy loptičky nech ovplyvňujú sily a kolízie, aby prirodzene reagovala na nárazníky."),
    ]),
    explanation("pattern", words("Actions before devices", "Akcie oddelené od zariadení"), words(
      "Describe the player's intent with named actions such as jump or steer. Controls can change without rewriting rules such as how strongly a jump launches the player.",
      "Zámer hráča vyjadri pomenovanými akciami, napríklad skok alebo riadenie. Ovládanie potom môžeš meniť bez úprav pravidiel určujúcich napríklad silu skoku."), [
      example("one-thumb-sky-climber", "A touch control can request the same jump as a keyboard action used during development.",
        "Dotykové ovládanie môže vyžiadať rovnaký skok ako klávesová akcia používaná pri vývoji."),
      example("night-shift-courier", "Tweak the keyboard layout without changing how the courier accelerates and turns.",
        "Uprav rozloženie klávesov bez toho, aby sa zmenilo zrýchlenie a otáčanie kuriéra."),
      example("pocket-pinball-table", "Keep left and right flipper actions distinct from how each flipper transfers momentum.",
        "Oddeľ akcie ľavej a pravej páčky od pravidiel, podľa ktorých páčky udávajú loptičke pohyb."),
    ]),
  ],
  "checkpoint-03": [
    explanation("concept", words("Local, world, and screen coordinates", "Lokálne, svetové a obrazovkové súradnice"), words(
      "A node's local position is relative to its parent, a world position belongs to the level, and the camera changes where that world position appears on screen. Check the coordinate space when a marker or target appears offset.",
      "Lokálna poloha uzla sa vzťahuje na rodiča, svetová poloha patrí úrovni a kamera mení, kde sa táto poloha zobrazí na obrazovke. Pri posunutej značke alebo cieli skontroluj súradnicový priestor."), [
      example("tiny-metroidvania", "A doorway can keep its spawn marker relative to the room no matter where the room sits in the map.",
        "Vstupné dvere môžu držať bod objavenia vzhľadom na miestnosť bez ohľadu na jej miesto na mape."),
      example("three-map-tower-defense", "The placement cursor needs to refer to the same map tile even when the camera moves.",
        "Kurzor musí ukazovať na správnu dlaždicu mapy aj vtedy, keď sa kamera pohybuje."),
      example("temple-escape", "A tap is measured on screen. Match it to a puzzle object after allowing for the camera's view.",
        "Dotyk je zaznamenaný na obrazovke. Pri určení predmetu hlavolamu zohľadni pohľad kamery."),
    ]),
    explanation("pattern", words("Rooms with explicit connections", "Miestnosti s jasnými prepojeniami"), words(
      "Let a reusable room own its contents and expose only a few entry points or interactions. The level can connect rooms without referencing every switch or prop inside them.",
      "Znovupoužiteľná miestnosť môže spravovať svoj obsah a sprístupniť len zopár vstupov alebo interakcií. Úroveň potom prepojí miestnosti bez odkazov na každý spínač či predmet."), [
      example("tiny-metroidvania", "Connect rooms through entrance markers so moving a room leaves its internal hazards and switches intact.",
        "Miestnosti prepoj cez vstupné značky. Keď miestnosť posunieš, jej vnútorné pasce a spínače ostanú na správnych miestach."),
      example("three-map-tower-defense", "Each map can tell a wave where its lane starts and ends while keeping its scenery independent.",
        "Každá mapa môže vlne určiť začiatok a koniec trasy a pritom spravovať vlastné dekorácie samostatne."),
      example("temple-escape", "A chamber can report that its puzzle is solved without choosing which chamber loads next.",
        "Komnata môže oznámiť vyriešenie hlavolamu bez toho, aby rozhodovala, ktorá komnata sa načíta ďalej."),
    ]),
  ],
  "checkpoint-04": [
    explanation("concept", words("Telegraphs and feedback", "Avizovanie a odozva"), words(
      "An advance cue gives the player time to recognize and react to a threat. Feedback after the event shows whether the player's response succeeded.",
      "Signál vopred dá hráčovi čas rozpoznať hrozbu a zareagovať. Odozva po udalosti ukáže, či reakcia vyšla."), [
      example("roguelike-arena-expedition", "Give a charging enemy a wind-up that reads differently from a ranged attack.",
        "Pred výpadom ukáž nábeh, ktorý hráč rozozná od prípravy útoku na diaľku."),
      example("museum-after-dark", "A visible turn or change in posture can warn that a guard is about to inspect a noisy area.",
        "Viditeľné otočenie alebo zmena postoja môže oznámiť, že strážnik ide preskúmať zdroj hluku."),
      example("clockwork-duel", "Show the boss's attack cue and its recovery window so waiting for an opening is a learnable strategy.",
        "Ukáž prípravu bossovho útoku aj chvíľu, keď sa po ňom spamätáva, aby sa hráč mohol naučiť vyčkať na príležitosť."),
    ]),
    explanation("pattern", words("Finite state machine", "Konečný stavový automat"), words(
      "Give a character a small set of modes with explicit transitions. This makes it easier to reason about which behavior runs now and what has to happen for it to change.",
      "Postave urči malú množinu režimov a jasné podmienky prechodu. Tak sa dá ľahšie určiť, čo postava robí teraz a kedy má správanie zmeniť."), [
      example("roguelike-arena-expedition", "Separate closing distance, preparing an attack, and recovering so each enemy has a readable rhythm.",
        "Oddeľ priblíženie, prípravu útoku a zotavenie, aby mal každý nepriateľ čitateľný rytmus."),
      example("museum-after-dark", "Give a guard patrol, investigate, and alert modes so losing sight of the player has a defined result.",
        "Strážnikovi urči režimy hliadkovania, skúmania a poplachu, aby bolo jasné, čo spraví, keď hráča stratí z dohľadu."),
      example("clockwork-duel", "Treat the boss's wind-up and recovery as distinct from the period when an attack can hit.",
        "Oddeľ bossov nábeh a zotavenie od fázy, v ktorej môže útok zasiahnuť."),
    ]),
  ],
  "checkpoint-05": [
    explanation("concept", words("Resources for game definitions", "Resources pre definície herných prvkov"), words(
      "A Godot Resource holds data that can be shared and edited separately from scene behavior. Use it for definitions such as prices or recipes and keep each player's mutable state separate.",
      "Godot Resource drží dáta, ktoré sa dajú zdieľať a upravovať oddelene od správania scény. Hodí sa na definície cien či receptov. Premenlivý stav konkrétneho hráča uchovávaj samostatne."), [
      example("wayfarers-guild", "Keep an item's name and base price in its definition and each owned quantity in the inventory.",
        "Názov a základnú cenu predmetu drž v definícii, vlastnené množstvo ulož do inventára."),
      example("moonlit-workshop", "Use one recipe definition for all machines of the same kind while each machine tracks its own progress.",
        "Pre stroje rovnakého druhu použi spoločný recept, no každý stroj nech sleduje vlastný progres."),
      example("last-case-detective", "Define clue text once and track which clues the player has found independently.",
        "Text každej stopy vytvor raz a samostatne sleduj, ktoré stopy už hráč našiel."),
    ]),
    explanation("pattern", words("A separate save format", "Samostatný formát uloženia"), words(
      "Save the facts needed to resume a session and rebuild the live scene from them. Stable identifiers are more useful in a save than references to nodes that will be recreated next time.",
      "Ulož údaje potrebné na pokračovanie a z nich pri ďalšom spustení obnov scénu. Stabilné identifikátory sú v uloženom súbore užitočnejšie než odkazy na uzly, ktoré sa znovu vytvoria."), [
      example("wayfarers-guild", "Store quest stages and item identifiers so the current quest and inventory can be reconstructed.",
        "Ulož stav úloh a identifikátory predmetov, aby sa dala obnoviť aktuálna úloha aj inventár."),
      example("moonlit-workshop", "Restore unlocked machines and amounts so a restarted session resumes the production chain.",
        "Obnov odomknuté stroje a množstvá, aby hra po spustení nadviazala na rozbehnutú výrobu."),
      example("last-case-detective", "Keep discovered clue identifiers and decisions so the case can resume from the chosen branch.",
        "Ulož identifikátory nájdených stôp a rozhodnutia, aby vyšetrovanie pokračovalo po zvolenej vetve."),
    ]),
  ],
  "checkpoint-06": [
    explanation("concept", words("Notifications and commands", "Udalosti a príkazy"), words(
      "A signal tells interested listeners that something already happened. A direct reference is useful when one part must explicitly ask a known collaborator to do something.",
      "Signál oznámi poslucháčom udalosť, ktorá už nastala. Priama referencia sa hodí, keď jedna časť potrebuje požiadať konkrétneho spolupracovníka o vykonanie akcie."), [
      example("rune-draft-roguelite", "Ask the encounter to resolve a card, then let the result notify the hand display and effects.",
        "Prikáž stretnutiu vyhodnotiť kartu a výsledok nech oznámi zmenu zobrazeniu kariet aj efektom."),
      example("harbor-colony", "Ask a worker to accept one assignment and announce resource changes to interested displays.",
        "Konkrétnemu robotníkovi prideľ úlohu a zmeny zásob oznám častiam rozhrania, ktoré ich zobrazujú."),
      example("puzzle-room-toolkit", "Let a switch announce its change while the room decides which door should move.",
        "Spínač oznámi zmenu a miestnosť rozhodne, ktoré dvere sa majú pohnúť."),
    ]),
    explanation("pattern", words("Composition for shared behavior", "Skladanie spoločného správania"), words(
      "Put reusable behavior in a small scene or component and give it clear inputs. Retain the ability to combine that behavior with an unrelated object when a new need appears.",
      "Znovupoužiteľné správanie vlož do malej scény alebo komponentu s jasnými vstupmi. Keď sa objaví nová potreba, správanie tak môžeš pridať aj inému typu objektu."), [
      example("rune-draft-roguelite", "Reuse a status effect in several cards and enemies that apply it in different ways.",
        "Použi rovnaký stavový efekt vo viacerých kartách aj u nepriateľov, ktorí ho vyvolávajú odlišne."),
      example("harbor-colony", "Reuse a storage component in buildings that produce, consume, or simply hold supplies.",
        "Komponent skladu použi v budovách, ktoré zásoby vyrábajú, spotrebúvajú alebo ich len skladujú."),
      example("puzzle-room-toolkit", "Put shared switch behavior in a small piece that can be paired with different room props.",
        "Spoločné správanie spínača ulož do malého dielu, ktorý môžeš spájať s rôznymi prvkami miestnosti."),
    ]),
  ],
  "checkpoint-07": [
    explanation("concept", words("Smoke checks after export", "Základná kontrola po exporte"), words(
      "A smoke check is a short pass through the exported build's essential actions. It catches issues with launching, input, and persistence that editor playtesting may miss.",
      "Základná kontrola je krátka skúška najdôležitejších akcií v exportovanej hre. Odhalí problémy so štartom, ovládaním a ukladaním, ktoré v editore nemusia byť viditeľné."), [
      example("tiny-terrarium", "Open the Android build, claim an item, and close and reopen the game on both an emulator and a real device.",
        "Spusť export pre Android, získaj predmet a hru zavri a znovu otvor v emulátore aj na reálnom zariadení."),
      example("time-trial-rooftop-run", "Start, finish, and restart a run in the Windows build with each supported control method.",
        "V exporte pre Windows spusti, dokonči a reštartuj pokus každým podporovaným spôsobom ovládania."),
      example("colorblind-friendly-relic-hunt", "Restart the Windows build after changing cue settings and check that all clues still work.",
        "Po zmene nastavení indícií reštartuj export pre Windows a over, že všetky stopy sú stále použiteľné."),
    ]),
    explanation("pattern", words("Redundant cues", "Viac spôsobov zobrazenia signálu"), words(
      "Give important information in two ways, such as a color plus a shape or label. The mechanic stays readable when a player cannot pick up one cue, especially under time pressure.",
      "Dôležitú informáciu zobraz dvoma spôsobmi, napríklad farbou aj tvarom alebo popisom. Mechanika ostane čitateľná, keď hráč jeden signál nezachytí, najmä pod časovým tlakom."), [
      example("tiny-terrarium", "Indicate a specimen is ready with an icon or label alongside the change in color.",
        "Pripravený exemplár označ okrem zmeny farby aj ikonou alebo popisom."),
      example("time-trial-rooftop-run", "Pair the time split's gain or loss color with a plus or minus sign players can recognize at a glance.",
        "Farbu zisku či straty času doplň znamienkom plus alebo mínus, ktoré hráč rozozná na prvý pohľad."),
      example("colorblind-friendly-relic-hunt", "Give each relic a distinct silhouette and label so a puzzle remains solvable with similar-looking colors.",
        "Každej relikvii daj odlišnú siluetu a označenie, aby sa hlavolam dal vyriešiť aj pri podobne vyzerajúcich farbách."),
    ]),
  ],
  "checkpoint-08": [
    explanation("concept", words("Playthrough testing", "Skúška celého prejdenia hry"), words(
      "Play one uninterrupted path from a fresh start through the ending. Testing the whole route can expose pacing, progression, or resources that behave correctly in isolated scenes but fail across the game.",
      "Prejdi jednou neprerušenou cestou od čistého štartu po koniec. Celý priebeh môže odhaliť problémy s tempom, postupom alebo zdrojmi, ktoré sa v samostatných scénach neprejavia."), [
      example("three-town-rpg-chapter", "Finish the quest from a fresh start and confirm essential items and dialogue stay available in each town.",
        "Dokonči úlohu od začiatku a over, že v každom meste ostávajú dostupné potrebné predmety a dialógy."),
      example("shattered-gate-expedition", "Finish a run and start the next one to check which rewards and unlocks carry over.",
        "Dokonči výpravu a spusti ďalšiu, aby si overil, ktoré odmeny a odomknuté prvky sa preniesli."),
      example("citadel-defense-campaign", "Play the maps in sequence and make sure rewards from early maps let the player handle the final defense.",
        "Prejdi mapy postupne a skontroluj, či odmeny zo skorších máp hráčovi stačia na zvládnutie poslednej obrany."),
    ]),
    explanation("pattern", words("A small vertical slice", "Malá vertikálna ukážka"), words(
      "Prove a short but complete stretch of the game with representative mechanics, feedback, and an ending. A finished small slice makes integration risks visible before you commit to more content.",
      "Over krátky, no úplný úsek hry s typickými mechanikami, odozvou a koncom. Dokončený malý úsek ukáže riziká prepojenia systémov skôr, než sa pustíš do tvorby ďalšieho obsahu."), [
      example("three-town-rpg-chapter", "Finish one conversation-to-quest-to-reward loop in one town before building the other two.",
        "V jednom meste dokonči sled rozhovor, úloha a odmena, kým začneš stavať ďalšie dve."),
      example("shattered-gate-expedition", "Prove touch combat, the end of one short run, and its unlock before adding areas.",
        "Over dotykový súboj, koniec krátkej výpravy a jej odmenu ešte pred pridávaním ďalších oblastí."),
      example("citadel-defense-campaign", "Run one map from tower placement through a completed wave and an upgrade before making the campaign.",
        "Na jednej mape prejdi od stavby veže cez dokončenú vlnu až po vylepšenie, kým začneš pripravovať kampaň."),
    ]),
  ],
};
