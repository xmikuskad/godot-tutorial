import { mountArenaGuide } from "./arena-guide.js";
import { checkpoints } from "./curriculum.js";
import { mountBrief } from "./briefs.js";
import { mountExplainers } from "./explainers.js";
import { progressStorageKey, readProgress, saveProgress } from "./progress.js";
import { mountProgressTransfer } from "./progress-transfer.js";

const conceptsById = new Map(checkpoints.flatMap(({ concepts }) => concepts.map(({ id, label }) => [id, label])));

function renderConceptOverview(list, empty, ids, language, title) {
  const items = [];
  for (const [id, label] of conceptsById) {
    if (!ids.has(id)) continue;
    const item = document.createElement("li");
    item.textContent = label[language];
    items.push(item);
  }
  list.replaceChildren(...items);
  list.setAttribute("aria-label", title);
  list.hidden = items.length === 0;
  empty.hidden = items.length !== 0;
}

export function mountRoadmap() {
  const index = document.querySelector("#checkpoint-index");
  const list = document.querySelector("#checkpoint-list");
  const route = document.querySelector("#route-sample");
  const navCurrent = document.querySelector("#current-checkpoint-link");
  const startLink = document.querySelector("#roadmap-start-link");
  const progressCount = document.querySelector("#progress-count");
  const finished = document.querySelector("#progress-finished");
  const practicedOverview = document.querySelector("#practiced-overview");
  const practicedEmpty = document.querySelector("#practiced-empty");
  const confidentOverview = document.querySelector("#confident-overview");
  const confidentEmpty = document.querySelector("#confident-empty");
  const storageWarning = document.querySelector("#progress-storage-warning");
  const checkpointTemplate = document.querySelector("#checkpoint-template");
  const projectTemplate = document.querySelector("#project-template");
  const updateText = [];
  const updateCheckpointState = [];
  const stored = readProgress();
  let progress = stored.state;
  let storageReadable = stored.available;
  let unsavedProgress = false;
  let locale;
  let copy;

  function renderProgress() {
    const completed = new Set(progress.completedCheckpoints);
    const confident = new Set(progress.confidentConcepts);
    const current = checkpoints.find(({ id }) => !completed.has(id));
    const practiced = new Set(checkpoints
      .filter(({ id }) => completed.has(id))
      .flatMap(({ concepts }) => concepts.map(({ id }) => id)));

    for (const update of updateCheckpointState) update(completed, confident, current?.id);
    progressCount.textContent = copy.progressCount(completed.size, checkpoints.length);
    finished.hidden = Boolean(current);
    storageWarning.hidden = storageReadable && !unsavedProgress;
    renderConceptOverview(practicedOverview, practicedEmpty, practiced, locale, copy.practicedLabel);
    renderConceptOverview(confidentOverview, confidentEmpty, confident, locale, copy.confidentLabel);

    const destination = current ? `#${current.id}` : "#roadmap";
    navCurrent.href = destination;
    navCurrent.hidden = !current;
    startLink.href = destination;
    if (!current) startLink.firstElementChild.textContent = copy.reviewLink;
    else if (current === checkpoints[0]) startLink.firstElementChild.textContent = copy.startLink;
    else startLink.firstElementChild.textContent = copy.continueLink;
  }

  function refreshStoredProgress() {
    const latest = readProgress();
    storageReadable = latest.available;
    if (storageReadable) progress = latest.state;
  }

  function changeProgress(field, id, checked) {
    if (storageReadable && !unsavedProgress) refreshStoredProgress();
    const values = new Set(progress[field]);
    if (checked) values.add(id);
    else values.delete(id);

    progress = { ...progress, [field]: [...values] };
    // A denied read can leave earlier saved progress in storage. Preserve it.
    unsavedProgress = !storageReadable || !saveProgress(progress);
    renderProgress();
  }

  const localizeProgressTransfer = mountProgressTransfer({
    getProgress() {
      if (storageReadable && !unsavedProgress) refreshStoredProgress();
      renderProgress();
      return progress;
    },
    restoreProgress(next) {
      if (!readProgress().available || !saveProgress(next)) return false;
      progress = next;
      storageReadable = true;
      unsavedProgress = false;
      renderProgress();
      return true;
    },
  });

  window.addEventListener("storage", (event) => {
    if (!storageReadable || unsavedProgress || (event.key !== progressStorageKey && event.key !== null)) return;
    refreshStoredProgress();
    renderProgress();
  });

  function localize(element, text, property = "textContent") {
    updateText.push((language) => { element[property] = text[language]; });
  }

  function addCheckpoint(checkpoint, position) {
    const number = String(position + 1).padStart(2, "0");
    const row = checkpointTemplate.content.firstElementChild.cloneNode(true);
    const article = row.querySelector("article");
    article.id = checkpoint.id;

    const heading = row.querySelector("h3");
    heading.id = `${checkpoint.id}-title`;
    article.setAttribute("aria-labelledby", heading.id);
    localize(heading, checkpoint.title);
    localize(row.querySelector(".checkpoint-description"), checkpoint.goal);
    localize(row.querySelector(".checkpoint-patterns span"), checkpoint.patterns);
    row.querySelector(".marker-number").textContent = number;
    if (checkpoint.id === "checkpoint-07") {
      const publishingLink = document.createElement("a");
      publishingLink.className = "checkpoint-publishing";
      publishingLink.href = "#publishing";
      row.querySelector(".checkpoint-content").append(publishingLink);
      updateText.push((_language, copy) => { publishingLink.textContent = copy.publishingTitle; });
    }

    const conceptList = row.querySelector(".concept-list");
    const confidence = row.querySelector(".checkpoint-confidence");
    const confidenceList = confidence.querySelector("ul");
    const conceptControls = [];
    for (const { id, label } of checkpoint.concepts) {
      const item = document.createElement("li");
      item.dataset.concept = id;
      localize(item, label);
      conceptList.append(item);

      const confidenceRow = document.createElement("li");
      const confidenceLabel = document.createElement("label");
      const input = document.createElement("input");
      const name = document.createElement("span");
      input.type = "checkbox";
      input.autocomplete = "off";
      input.addEventListener("change", () => changeProgress("confidentConcepts", id, input.checked));
      localize(name, label);
      confidenceLabel.append(input, name);
      confidenceRow.append(confidenceLabel);
      confidenceList.append(confidenceRow);
      conceptControls.push({ id, label, item, input });
    }

    const projectList = row.querySelector(".project-list");
    for (const project of checkpoint.projects) {
      const pitch = projectTemplate.content.firstElementChild.cloneNode(true);
      pitch.id = project.id;
      localize(pitch.querySelector("h4"), project.title);
      localize(pitch.querySelector(".project-genre"), project.genre);
      localize(pitch.querySelector(".project-loop"), project.loop);
      pitch.querySelector(".project-platform").textContent = project.platform;
      mountBrief(pitch, localize);
      projectList.append(pitch);
    }
    if (checkpoint.id === "checkpoint-01") {
      const choiceNote = document.createElement("p");
      choiceNote.className = "project-choice-note";
      localize(choiceNote, {
        en: "No project is selected yet. Compare the three ideas below, then choose which one you want to build first.",
        sk: "Zatiaľ nemáš vybraný projekt. Porovnaj si tri námety nižšie a potom si vyber, ktorý chceš vytvoriť ako prvý.",
      });
      projectList.before(choiceNote);
    }

    const indexRow = document.createElement("li");
    const link = document.createElement("a");
    const indexNumber = document.createElement("span");
    indexNumber.textContent = number;
    const indexTitle = document.createElement("span");
    localize(indexTitle, checkpoint.title);
    link.href = `#${checkpoint.id}`;
    link.append(indexNumber, " ", indexTitle);
    indexRow.append(link);

    const marker = row.querySelector(".marker-label");
    const routePoint = document.createElement("span");
    routePoint.className = "route-point";
    route.append(routePoint);
    const details = row.querySelector(".checkpoint-projects");
    if (projectList.querySelector("#score-attack-arena")) {
      mountArenaGuide(projectList.querySelector("#score-attack-arena"), localize);
    }
    const localizeExplainers = mountExplainers(row.querySelector(".checkpoint-explainers"), checkpoint, localize,
      () => { details.open = true; });
    link.addEventListener("click", () => { details.open = true; });
    index.append(indexRow);
    list.append(row);

    const completion = row.querySelector(".checkpoint-toggle input");
    completion.addEventListener("change", () => changeProgress("completedCheckpoints", checkpoint.id, completion.checked));
    const completionText = row.querySelector(".checkpoint-toggle span");
    const patternLabel = row.querySelector(".checkpoint-patterns strong");
    const summary = details.querySelector("summary");
    const confidenceSummary = confidence.querySelector("summary");
    const confidenceNote = confidence.querySelector("p");
    updateText.push((language, copy) => {
      conceptList.setAttribute("aria-label", copy.conceptListLabel);
      projectList.setAttribute("aria-label", copy.projectOptions);
      patternLabel.textContent = copy.patternsLabel;
      summary.textContent = checkpoint.id === "checkpoint-01"
        ? copy.firstProjectChoice
        : copy.projectOptions;
      localizeExplainers(copy);
      confidenceSummary.textContent = copy.confidenceSummary;
      confidenceNote.textContent = copy.confidenceNote;
      completionText.textContent = copy.completionToggle;
      for (const { input, label } of conceptControls) {
        input.setAttribute("aria-label", `${copy.confidentLabel}: ${label[language]}`);
      }
    });
    updateCheckpointState.push((completed, confident, currentId) => {
      const isComplete = completed.has(checkpoint.id);
      const isCurrent = currentId === checkpoint.id;
      if (isCurrent && !article.classList.contains("checkpoint-current")) details.open = true;
      article.classList.toggle("checkpoint-current", isCurrent);
      article.classList.toggle("checkpoint-complete", isComplete);
      marker.hidden = !isCurrent && !isComplete;
      marker.textContent = isComplete ? copy.completeLabel : copy.currentLabel;
      completion.checked = isComplete;
      if (isCurrent) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
      routePoint.textContent = isComplete ? "✓" : position + 1;
      routePoint.classList.toggle("route-point-done", isComplete);
      routePoint.classList.toggle("route-point-current", isCurrent);
      for (const { id, input, item } of conceptControls) {
        input.checked = confident.has(id);
        item.classList.toggle("is-practiced", isComplete);
      }
    });
  }

  checkpoints.forEach(addCheckpoint);

  function revealLinkedProjectOptions() {
    const target = document.getElementById(location.hash.slice(1));
    const details = target?.closest(".checkpoint")?.querySelector(".checkpoint-projects");
    if (details) details.open = true;
    return details ? target : null;
  }

  const initialTarget = revealLinkedProjectOptions();
  if (initialTarget) requestAnimationFrame(() => initialTarget.scrollIntoView({ behavior: "instant" }));
  window.addEventListener("hashchange", revealLinkedProjectOptions);

  return (language, translations) => {
    locale = language;
    copy = translations;
    for (const update of updateText) update(language, translations);
    renderProgress();
    localizeProgressTransfer(translations.backupMessages);
  };
}
