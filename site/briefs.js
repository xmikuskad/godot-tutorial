const sections = {
  scope: { en: "Design and scope", sk: "Návrh a rozsah" },
  assets: { en: "Prepare artwork", sk: "Príprava grafiky" },
  build: { en: "Build and practise", sk: "Tvorba a nácvik" },
  test: { en: "Playtest", sk: "Herný test" },
  polish: { en: "Polish", sk: "Doladenie" },
  export: { en: "Windows export", sk: "Export pre Windows" },
};

const artwork = { title: "Kenney Pixel Pack", url: "https://kenney.nl/assets/pixel-pack" };

const briefs = {
  "score-attack-arena": {
    scope: {
      en: "Sketch one arena with one enemy type. Each pickup earns a point. One hit ends the run. Keep the best score for this session.",
      sk: "Načrtni jednu arénu s jedným typom nepriateľa. Každý predmet pridá bod. Jeden zásah ukončí pokus. Najlepšie skóre si hra pamätá do vypnutia.",
    },
    assets: {
      en: "Use the arrow for the player, spiked eye for enemies and diamond for pickups.",
      sk: "Hráča znázorni šípkou, nepriateľov okom s ostňami a predmety kosoštvorcom.",
    },
    build: {
      en: "Map movement to input actions. Let the arena spawn enemy scenes at shorter intervals. Use overlap signals to update the HUD or end the run.",
      sk: "Priraď pohyb vstupným akciám. V aréne vytváraj scény nepriateľov v kratších intervaloch. Signálmi pri prekrytí aktualizuj skóre na HUD alebo ukonči pokus.",
    },
    test: {
      en: "Restart during a busy wave. Check that enemies disappear and the initial pace returns while the best score stays.",
      sk: "Reštartuj hru uprostred náročnej vlny. Over, či nepriatelia zmiznú, tempo sa vráti na pôvodnú hodnotu a rekord zostane.",
    },
    polish: {
      en: "Mark incoming enemies at the edge and flash the score on pickup.",
      sk: "Na okraji arény naznač príchod nepriateľov. Pri zbere nech skóre blikne.",
    },
    export: {
      en: "Run the exported build outside Godot and beat a previous score on a second run.",
      sk: "Spusť exportovanú hru mimo Godotu a na druhý pokus prekonaj prvé skóre.",
    },
  },
  "one-room-precision-platformer": {
    scope: {
      en: "Draw one screen with three jumps, one hazard, a key and a locked door. A fall resets the whole room.",
      sk: "Rozvrhni na jednu obrazovku tri skoky, jednu pascu, kľúč a zamknuté dvere. Po páde sa obnoví celá miestnosť.",
    },
    assets: {
      en: "Choose floor tiles and a character. Sketch matching key, door and hazard icons if needed.",
      sk: "Vyber dlaždice podlahy a postavu. Podľa potreby dokresli v rovnakom štýle kľúč, dvere a pascu.",
    },
    build: {
      en: "Allow jump input only while grounded. Let the key scene signal the room to unlock the door and show the key on the HUD.",
      sk: "Skok povoľ len vtedy, keď postava stojí na zemi. Keď scéna kľúča vyšle signál, miestnosť odomkne dvere a zobrazí kľúč na HUD.",
    },
    test: {
      en: "Try the door without the key. Then collect it, fall and check that the door locks again and the key returns.",
      sk: "Skús otvoriť dvere bez kľúča. Potom ho zober a spadni. Over, či sa dvere znova zamknú a kľúč sa vráti.",
    },
    polish: {
      en: "Show the door opening from across the room. Keep retries quick by skipping the intro after a fall.",
      sk: "Otvorenie dverí musí byť viditeľné aj z druhého konca miestnosti. Po páde preskoč úvod, aby sa dalo hneď pokračovať.",
    },
    export: {
      en: "Launch the exported game with the keyboard, retry a jump and reach the win screen.",
      sk: "Spusť exportovanú hru a pomocou klávesnice zopakuj skok a dostaň sa až na víťaznú obrazovku.",
    },
  },
  "push-block-vault": {
    scope: {
      en: "Plan three small rooms with one or two crates each. Push one crate at a time. Reset only the current room if stuck.",
      sk: "Navrhni tri malé miestnosti s jednou alebo dvoma debnami. Naraz môžeš tlačiť len jednu. Ak uviazneš, obnovíš iba aktuálnu miestnosť.",
    },
    assets: {
      en: "Pick square floor and wall tiles. Draw a crate and a target whose corners stay visible under it.",
      sk: "Vyber štvorcové dlaždice podlahy a stien. Nakresli debnu a cieľ tak, aby spod debny stále vyčnievali rohy cieľa.",
    },
    build: {
      en: "Turn each input into one grid step. Check for a free cell before pushing. Let each room signal completion to advance the HUD and load the next scene.",
      sk: "Každý vstup posunie hráča o políčko. Pred posunutím debny over voľné miesto. Signál o vyriešení miestnosti zmení číslo na HUD a načíta ďalšiu scénu.",
    },
    test: {
      en: "Try pushing two crates together. Trap one in a corner, reset and solve all three rooms in order.",
      sk: "Skús posunúť dve debny naraz. Zatlač jednu do kúta, obnov miestnosť a postupne vyrieš všetky tri hlavolamy.",
    },
    polish: {
      en: "Snap crates into place and add a tick to occupied targets. Keep the reset key visible.",
      sk: "Nech debny zapadnú na miesto. Obsadené ciele označ fajkou a na obrazovke nechaj zobrazený kláves na reštart.",
    },
    export: {
      en: "Open the exported build, finish the last room and start a fresh game from the results screen.",
      sk: "Spusť exportovanú hru, dokonči poslednú miestnosť a z obrazovky s výsledkom začni novú hru.",
    },
  },
};

export function mountBrief(pitch, localize) {
  const brief = briefs[pitch.id];
  if (!brief) return;

  const details = document.createElement("details");
  details.className = "project-brief";
  const summary = document.createElement("summary");
  localize(summary, { en: "Project brief", sk: "Plán projektu" });
  const steps = document.createElement("dl");
  for (const [key, label] of Object.entries(sections)) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    localize(term, label);
    localize(description, brief[key]);
    steps.append(term, description);
    if (key === "assets" && pitch.id === "score-attack-arena") {
      const source = document.createElement("dd");
      const link = document.createElement("a");
      link.href = "./arena.zip";
      link.download = "arena.zip";
      localize(link, { en: "Arena assets and credits (ZIP)", sk: "Podklady pre arénu a ich pôvod (ZIP)" });
      source.append(link);
      steps.append(source);
    } else if (key === "assets") {
      const source = document.createElement("dd");
      const link = document.createElement("a");
      link.href = artwork.url;
      link.textContent = artwork.title;
      const license = document.createElement("span");
      localize(license, {
        en: " (CC0) is a candidate. Credit is optional. When work starts, record the source and license and commit only files you use.",
        sk: " (CC0) je možný zdroj. Uvedenie autora je dobrovoľné. Na začiatku tvorby zapíš zdroj a licenciu a do repozitára pridaj len použité súbory.",
      });
      source.append(link, license);
      steps.append(source);
    }
  }
  details.append(summary, steps);
  pitch.append(details);
}
