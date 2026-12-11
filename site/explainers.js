import { checkpointExplainers } from "./explainer-content.js";

export function mountExplainers(details, checkpoint, localize, revealProjects) {
  const explanations = checkpointExplainers[checkpoint.id];
  if (!explanations?.length) {
    details.hidden = true;
    return () => {};
  }
  const notes = details.querySelector(".explainer-notes");
  const template = document.querySelector("#explainer-template");
  const kindLabels = [];

  for (const explanation of explanations) {
    const note = template.content.firstElementChild.cloneNode(true);
    kindLabels.push({ element: note.querySelector(".explainer-kind"), kind: explanation.kind });
    localize(note.querySelector("h4"), explanation.title);
    localize(note.querySelector(".explainer-purpose"), explanation.purpose);

    const examples = note.querySelector("ul");
    for (const { projectId, text } of explanation.examples) {
      const project = checkpoint.projects.find(({ id }) => id === projectId);
      if (!project) continue;
      const example = document.createElement("li");
      const link = document.createElement("a");
      const purpose = document.createElement("span");
      link.href = `#${project.id}`;
      link.addEventListener("click", revealProjects);
      localize(link, project.title);
      localize(purpose, text);
      example.append(link, " ", purpose);
      examples.append(example);
    }
    notes.append(note);
  }

  const summary = details.querySelector("summary");
  const help = details.querySelector(".explainer-help");
  return (copy) => {
    summary.textContent = copy.optionalTheory;
    help.textContent = copy.theoryHelp;
    for (const { element, kind } of kindLabels) element.textContent = copy.explainerKinds[kind];
  };
}
