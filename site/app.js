const translations = {
  sk: {
    skip: "Preskočiť na obsah",
    brandHome: "Godot Fieldnotes, domov",
    mainNavLabel: "Hlavná navigácia",
    languageLabel: "Jazyk stránky",
    routePreviewLabel: "Ukážka cesty checkpointami",
    conceptListLabel: "Koncepty v tomto checkpointe",
    navRoadmap: "Roadmapa",
    navCheckpoint: "Aktuálny checkpoint",
    eyebrow: "Tvoja praktická cesta cez 2D game dev",
    heroTitle: "Jedna hra naraz.<br>Vždy o kúsok ďalej.",
    heroText: "Uč sa Godot cez malé hry, ktoré sa dajú dokončiť. Každý checkpoint pridá nový nástroj do tvojej výbavy.",
    startLink: "Začať prvým checkpointom",
    routeLabel: "Tvoja trasa",
    routePace: "vlastným tempom",
    routeStart: "Godot základy",
    routeNext: "ďalšie checkpointy",
    pathEyebrow: "Mapa učenia",
    pathTitle: "Začni tu",
    pathNote: "Odporúčané poradie, otvorená cesta.",
    currentLabel: "Aktuálne",
    checkpointKicker: "Checkpoint 1 · rýchly Godot baseline",
    checkpointTitle: "Godot základy a prvá dokončená slučka",
    checkpointDescription: "Rýchlo si overíš, čo už poznáš zo scén, node-ov a editora. Potom si vyberieš malú hru, na ktorej si precvičíš vstup, signály, kolízie a kompletný herný loop.",
    conceptScenes: "scény a node-y",
    conceptInput: "vstup a signály",
    conceptLoop: "herná slučka",
    viewCheckpoint: "Pozrieť checkpoint",
    upcomingText: "Ďalšie checkpointy rozšíria tvoju výbavu o pohyb, svety, súboje, herné systémy a vyladenie hier.",
    footerLine: "Vytvorené pre zvedavých tvorcov hier. Malé kroky, hotové hry.",
    backToTop: "Späť na začiatok",
    pageTitle: "Godot Fieldnotes — 2D vývoj hier, checkpoint po checkpointe",
    pageDescription: "Praktická cesta k tvorbe 2D hier v Godote, vlastným tempom."
  },
  en: {
    skip: "Skip to content",
    brandHome: "Godot Fieldnotes, home",
    mainNavLabel: "Main navigation",
    languageLabel: "Page language",
    routePreviewLabel: "Preview of the checkpoint route",
    conceptListLabel: "Concepts in this checkpoint",
    navRoadmap: "Roadmap",
    navCheckpoint: "Current checkpoint",
    eyebrow: "Your practical path through 2D game dev",
    heroTitle: "One game at a time.<br>A little further each time.",
    heroText: "Learn Godot by making small games you can finish. Each checkpoint adds another tool to your kit.",
    startLink: "Start with the first checkpoint",
    routeLabel: "Your route",
    routePace: "at your own pace",
    routeStart: "Godot basics",
    routeNext: "more checkpoints",
    pathEyebrow: "Learning map",
    pathTitle: "Start here",
    pathNote: "A suggested order. The whole path stays open.",
    currentLabel: "Current",
    checkpointKicker: "Checkpoint 1 · quick Godot baseline",
    checkpointTitle: "Godot basics and your first complete loop",
    checkpointDescription: "Quickly check what you already know about scenes, nodes, and the editor. Then choose a small game to practise input, signals, collisions, and a complete gameplay loop.",
    conceptScenes: "scenes and nodes",
    conceptInput: "input and signals",
    conceptLoop: "gameplay loop",
    viewCheckpoint: "View checkpoint",
    upcomingText: "Later checkpoints add movement, worlds, combat, game systems, and the craft of polishing a game.",
    footerLine: "Made for curious game makers. Small steps, finished games.",
    backToTop: "Back to top",
    pageTitle: "Godot Fieldnotes — 2D game development, one checkpoint at a time",
    pageDescription: "A practical, self-paced path to making 2D games with Godot."
  }
};

const languageButtons = document.querySelectorAll("[data-locale]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const translatableLabels = document.querySelectorAll("[data-i18n-aria]");
const descriptionMeta = document.querySelector('meta[name="description"]');
const languageStorageKey = "godot-fieldnotes-language";

function setLanguage(locale) {
  const language = Object.hasOwn(translations, locale) ? locale : "sk";
  document.documentElement.lang = language;

  for (const node of translatableNodes) {
    const key = node.dataset.i18n;
    const value = translations[language][key];
    if (value !== undefined) node.innerHTML = value;
  }

  for (const node of translatableLabels) {
    const key = node.dataset.i18nAria;
    const value = translations[language][key];
    if (value !== undefined) node.setAttribute("aria-label", value);
  }

  document.title = translations[language].pageTitle;
  descriptionMeta.content = translations[language].pageDescription;

  for (const button of languageButtons) {
    const selected = button.dataset.locale === language;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.locale);
    try {
      localStorage.setItem(languageStorageKey, button.dataset.locale);
    } catch {
      // The language switch still works without browser storage.
    }
  });
}

function readSavedLanguage() {
  try {
    return localStorage.getItem(languageStorageKey);
  } catch {
    return null;
  }
}

setLanguage(readSavedLanguage());
