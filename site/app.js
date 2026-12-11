import { mountRoadmap } from "./roadmap.js";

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
    pathTitle: "Osem checkpointov",
    pathNote: "Odporúčané poradie. Každý checkpoint si môžeš prezrieť hneď.",
    checkpointIndex: "Prehľad checkpointov",
    currentLabel: "Aktuálne",
    patternsLabel: "Vzory a prístupy",
    projectOptions: "Tri námety na hru",
    detourTitle: "Voliteľné odbočky",
    detourText: "Podľa projektu môžeš neskôr preskúmať procedurálne generovanie a navigáciu, pokročilé súboje a AnimationTree, shadery a 2D osvetlenie, tvorbu obsahu a editorových nástrojov, lokalizáciu, prístupnosť, profilovanie, multiplayer, migráciu uložených dát alebo publikovanie.",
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
    pathTitle: "Eight checkpoints",
    pathNote: "Follow the suggested order or browse any checkpoint now.",
    checkpointIndex: "Checkpoint index",
    currentLabel: "Current",
    patternsLabel: "Patterns and approaches",
    projectOptions: "Three game ideas",
    detourTitle: "Optional detours",
    detourText: "Explore procedural generation and navigation, advanced combat and AnimationTree, shaders and 2D lighting, content pipelines and editor tools, localization, accessibility, profiling, multiplayer, save migration, or publishing when your project calls for it.",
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
const localizeRoadmap = mountRoadmap();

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
  localizeRoadmap(language, translations[language]);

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
