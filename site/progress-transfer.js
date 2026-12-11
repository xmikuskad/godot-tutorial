import { encodeProgressBackup, readProgressBackup } from "./progress.js";

const backupName = "godot-fieldnotes-progress.json";
const maxBackupBytes = 64 * 1024;

function downloadBackup(state) {
  const blob = new Blob([encodeProgressBackup(state)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = backupName;
  link.hidden = true;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function mountProgressTransfer({ getProgress, restoreProgress }) {
  const exportButton = document.querySelector("#progress-export");
  const importButton = document.querySelector("#progress-import");
  const input = document.querySelector("#progress-file");
  const status = document.querySelector("#progress-transfer-status");
  let latestSelection = 0;
  let messageKey;
  let messages;

  function displayMessage(key) {
    messageKey = key;
    status.textContent = messages?.[key] ?? "";
  }

  exportButton.addEventListener("click", () => {
    try {
      downloadBackup(getProgress());
      displayMessage("exportStarted");
    } catch {
      displayMessage("exportFailed");
    }
  });

  importButton.addEventListener("click", () => input.click());
  input.addEventListener("change", async () => {
    const file = input.files[0];
    input.value = "";
    if (!file) return;

    const selection = ++latestSelection;
    if (file.size > maxBackupBytes) {
      displayMessage("tooLarge");
      return;
    }

    displayMessage("reading");
    let text;
    try {
      text = await file.text();
    } catch {
      if (selection === latestSelection) displayMessage("readFailed");
      return;
    }
    if (selection !== latestSelection) return;

    const { state, error } = readProgressBackup(text);
    if (error) displayMessage(error);
    else displayMessage(restoreProgress(state) ? "restored" : "saveFailed");
  });

  return (translations) => {
    messages = translations;
    displayMessage(messageKey);
  };
}
