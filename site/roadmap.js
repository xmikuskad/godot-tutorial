import { checkpoints } from "./curriculum.js";

export function mountRoadmap() {
  const index = document.querySelector("#checkpoint-index");
  const list = document.querySelector("#checkpoint-list");
  const checkpointTemplate = document.querySelector("#checkpoint-template");
  const projectTemplate = document.querySelector("#project-template");
  const updateText = [];

  function localize(element, text) {
    updateText.push((language) => { element.textContent = text[language]; });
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

    const conceptList = row.querySelector(".concept-list");
    for (const { id, label } of checkpoint.concepts) {
      const item = document.createElement("li");
      item.dataset.concept = id;
      localize(item, label);
      conceptList.append(item);
    }

    const projectList = row.querySelector(".project-list");
    for (const project of checkpoint.projects) {
      const pitch = projectTemplate.content.firstElementChild.cloneNode(true);
      pitch.id = project.id;
      localize(pitch.querySelector("h4"), project.title);
      localize(pitch.querySelector(".project-genre"), project.genre);
      localize(pitch.querySelector(".project-loop"), project.loop);
      pitch.querySelector(".project-platform").textContent = project.platform;
      projectList.append(pitch);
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
    const details = row.querySelector("details");
    if (position === 0) {
      article.classList.add("checkpoint-current");
      marker.hidden = false;
      details.open = true;
      link.setAttribute("aria-current", "step");
    }
    link.addEventListener("click", () => { details.open = true; });
    index.append(indexRow);
    list.append(row);

    const patternLabel = row.querySelector(".checkpoint-patterns strong");
    const summary = details.querySelector("summary");
    updateText.push((_language, copy) => {
      marker.textContent = copy.currentLabel;
      conceptList.setAttribute("aria-label", copy.conceptListLabel);
      projectList.setAttribute("aria-label", copy.projectOptions);
      patternLabel.textContent = copy.patternsLabel;
      summary.textContent = copy.projectOptions;
    });
  }

  checkpoints.forEach(addCheckpoint);

  function revealLinkedProjectOptions() {
    const target = document.getElementById(location.hash.slice(1));
    const details = target?.closest(".checkpoint")?.querySelector("details");
    if (details) details.open = true;
    return details ? target : null;
  }

  const initialTarget = revealLinkedProjectOptions();
  if (initialTarget) requestAnimationFrame(() => initialTarget.scrollIntoView({ behavior: "instant" }));
  window.addEventListener("hashchange", revealLinkedProjectOptions);

  return (language, copy) => {
    for (const update of updateText) update(language, copy);
  };
}
