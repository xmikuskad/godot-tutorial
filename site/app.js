import { mountRoadmap } from "./roadmap.js";
import { mountPublishingGuides } from "./publishing.js";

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
    continueLink: "Pokračovať v aktuálnom checkpointe",
    reviewLink: "Prezrieť roadmapu",
    routeLabel: "Tvoja trasa",
    routePace: "vlastným tempom",
    routeStart: "Godot základy",
    routeNext: "Hotová hra",
    pathEyebrow: "Mapa učenia",
    pathTitle: "Osem checkpointov",
    pathNote: "Odporúčané poradie. Každý checkpoint si môžeš prezrieť hneď.",
    checkpointIndex: "Prehľad checkpointov",
    currentLabel: "Aktuálne",
    completeLabel: "Hotovo",
    completionToggle: "Checkpoint je dokončený",
    progressTitle: "Prehľad progresu",
    progressCount: (complete, total) => `Dokončené checkpointy: ${complete} z ${total}`,
    allCheckpointsComplete: "Celá cesta je dokončená.",
    practicedLabel: "Precvičené",
    practicedEmpty: "Zatiaľ nemáš precvičené žiadne koncepty.",
    confidentLabel: "Zvládam",
    confidentEmpty: "Zatiaľ si žiaden koncept neoznačil ako zvládnutý.",
    confidenceSummary: "Zhodnotiť, čo zvládam",
    confidenceNote: "Označ koncepty, ktoré dokážeš znovu použiť bez pomoci.",
    progressStorageWarning: "Prehliadač progres neuložil. Zmeny zostanú len na tejto karte.",
    backupTitle: "Záloha progresu",
    backupNote: "Import nahradí aktuálny progres. Ak si ho chceš ponechať, najprv ho exportuj.",
    backupExport: "Exportovať progres",
    backupImport: "Importovať progres",
    backupMessages: {
      exportStarted: "Sťahovanie zálohy sa spustilo.",
      exportFailed: "Zálohu sa nepodarilo stiahnuť.",
      reading: "Kontrolujem zálohu…",
      invalid: "Tento súbor nie je platná záloha progresu.",
      unsupported: "Táto verzia zálohy nie je podporovaná.",
      tooLarge: "Záloha je priveľká. Vyber súbor s veľkosťou najviac 64 KiB.",
      readFailed: "Súbor zálohy sa nepodarilo prečítať.",
      saveFailed: "Prehliadač nedokázal uložiť zálohu. Aktuálny progres sa nezmenil.",
      restored: "Progres bol obnovený zo zálohy.",
    },
    patternsLabel: "Vzory a prístupy",
    projectOptions: "Tri námety na hru",
    alternativeProjectOptions: "Alternatívne projekty (voliteľné)",
    optionalTheory: "Voliteľná teória",
    theoryHelp: "Ak sa zasekneš, pomenuj mechaniku a opíš, čo sa deje pri tvojom pokuse. Najprv si vypýtaj nápovedu. Ak to nestačí, požiadaj o niekoľko prístupov a potom o jeden konkrétny príklad.",
    explainerKinds: { concept: "Koncept", pattern: "Vzor" },
    detourTitle: "Voliteľné odbočky",
    detourText: "Podľa projektu môžeš neskôr preskúmať procedurálne generovanie a navigáciu, pokročilé súboje a AnimationTree, shadery a 2D osvetlenie, tvorbu obsahu a editorových nástrojov, lokalizáciu, prístupnosť, profilovanie, multiplayer, migráciu uložených dát alebo publikovanie.",
    publishingTitle: "Voliteľné návody na vydanie",
    publishingOptional: "Vydanie hry je voliteľné. Na dokončenie checkpointu stačí otestovaný export.",
    publishingDate: "Požiadavky boli overené 11. decembra 2026. Pred vydaním si skontroluj aktuálne pravidlá v prepojenej oficiálnej dokumentácii.",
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
    continueLink: "Continue to the current checkpoint",
    reviewLink: "Review the roadmap",
    routeLabel: "Your route",
    routePace: "at your own pace",
    routeStart: "Godot basics",
    routeNext: "Complete game",
    pathEyebrow: "Learning map",
    pathTitle: "Eight checkpoints",
    pathNote: "Follow the suggested order or browse any checkpoint now.",
    checkpointIndex: "Checkpoint index",
    currentLabel: "Current",
    completeLabel: "Complete",
    completionToggle: "Checkpoint complete",
    progressTitle: "Progress overview",
    progressCount: (complete, total) => `${complete} of ${total} checkpoints complete`,
    allCheckpointsComplete: "All checkpoints complete.",
    practicedLabel: "Practiced",
    practicedEmpty: "No practiced concepts yet.",
    confidentLabel: "Confident",
    confidentEmpty: "No concepts marked confident yet.",
    confidenceSummary: "Check my confidence",
    confidenceNote: "Check the concepts you feel you can use again without help.",
    progressStorageWarning: "Your browser could not save progress. Changes will stay in this tab only.",
    backupTitle: "Progress backup",
    backupNote: "Importing replaces your current progress. Export a copy first to keep it.",
    backupExport: "Export progress",
    backupImport: "Import progress",
    backupMessages: {
      exportStarted: "Backup download started.",
      exportFailed: "The backup could not be downloaded.",
      reading: "Checking the backup…",
      invalid: "This file is not a valid progress backup.",
      unsupported: "This backup version is not supported.",
      tooLarge: "The backup is too large. Choose a file no larger than 64 KiB.",
      readFailed: "The backup file could not be read.",
      saveFailed: "Your browser could not save the backup. Your current progress is unchanged.",
      restored: "Progress restored from backup.",
    },
    patternsLabel: "Patterns and approaches",
    projectOptions: "Three game ideas",
    alternativeProjectOptions: "Alternative projects (optional)",
    optionalTheory: "Optional theory",
    theoryHelp: "If you get stuck, name the mechanic and describe what happens when you try it. Ask for a hint first. If you need more, ask for a few approaches, then one focused example.",
    explainerKinds: { concept: "Concept", pattern: "Pattern" },
    detourTitle: "Optional detours",
    detourText: "Explore procedural generation and navigation, advanced combat and AnimationTree, shaders and 2D lighting, content pipelines and editor tools, localization, accessibility, profiling, multiplayer, save migration, or publishing when your project calls for it.",
    publishingTitle: "Optional publishing guides",
    publishingOptional: "Publishing is optional. A tested export is enough to complete a checkpoint.",
    publishingDate: "Requirements checked on 11 December 2026. Recheck the linked official documentation before publishing.",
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
const localizePublishing = mountPublishingGuides();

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
  localizePublishing(language);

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
