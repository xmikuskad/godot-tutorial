import { checkpoints } from "./curriculum.js";

export const progressStorageKey = "godot-fieldnotes-progress";
const backupFormat = "godot-fieldnotes-progress";
const version = 1;
const checkpointIds = checkpoints.map(({ id }) => id);
const conceptIds = [...new Set(checkpoints.flatMap(({ concepts }) => concepts.map(({ id }) => id)))];

function emptyProgress() {
  return { version, completedCheckpoints: [], confidentConcepts: [] };
}

function parseJson(serialized) {
  try {
    return JSON.parse(serialized);
  } catch {
    return null;
  }
}

function normalizeProgress(data) {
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
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function encodeProgressBackup({ completedCheckpoints, confidentConcepts }) {
  return `${JSON.stringify({ format: backupFormat, version, completedCheckpoints, confidentConcepts }, null, 2)}\n`;
}

export function readProgressBackup(serialized) {
  const data = parseJson(serialized);
  if (data?.format !== backupFormat || !Number.isSafeInteger(data.version) || data.version < 1) {
    return { error: "invalid" };
  }
  if (data.version !== version) return { error: "unsupported" };

  const state = normalizeProgress(data);
  if (!state || data.completedCheckpoints.some((id) => !checkpointIds.includes(id)) ||
    data.confidentConcepts.some((id) => !conceptIds.includes(id))) {
    return { error: "invalid" };
  }
  return { state };
}

export function readProgress() {
  try {
    const data = localStorage.getItem(progressStorageKey);
    return { state: normalizeProgress(parseJson(data)) ?? emptyProgress(), available: true };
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
