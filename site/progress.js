import { checkpoints } from "./curriculum.js";

export const progressStorageKey = "godot-fieldnotes-progress";
const version = 1;
const checkpointIds = checkpoints.map(({ id }) => id);
const conceptIds = [...new Set(checkpoints.flatMap(({ concepts }) => concepts.map(({ id }) => id)))];

function emptyProgress() {
  return { version, completedCheckpoints: [], confidentConcepts: [] };
}

export function decodeProgress(serialized) {
  try {
    const data = JSON.parse(serialized);
    if (data?.version !== version || !isStringArray(data.completedCheckpoints) || !isStringArray(data.confidentConcepts)) {
      return null;
    }
    const completed = new Set(data.completedCheckpoints);
    const confident = new Set(data.confidentConcepts);
    return {
      version,
      completedCheckpoints: checkpointIds.filter((id) => completed.has(id)),
      confidentConcepts: conceptIds.filter((id) => confident.has(id)),
    };
  } catch {
    return null;
  }
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function readProgress() {
  try {
    const data = localStorage.getItem(progressStorageKey);
    return { state: decodeProgress(data) ?? emptyProgress(), available: true };
  } catch {
    return { state: emptyProgress(), available: false };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(progressStorageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
