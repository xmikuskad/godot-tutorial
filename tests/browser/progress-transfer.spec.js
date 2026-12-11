const { readFile } = require("node:fs/promises");
const { test, expect } = require("@playwright/test");

async function chooseBackup(page, buttonName, file) {
  const chooserPromise = page.waitForEvent("filechooser");
  await page.getByRole("button", { name: buttonName, exact: true }).click();
  const chooser = await chooserPromise;
  await chooser.setFiles(file);
}

const backup = {
  format: "godot-fieldnotes-progress",
  version: 1,
  completedCheckpoints: ["checkpoint-02"],
  confidentConcepts: [],
};

function backupFile(contents) {
  return { name: "backup.json", mimeType: "application/json", buffer: Buffer.from(contents) };
}

async function setExistingProgress(page) {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const basics = page.getByRole("article", { name: /Godot basics/ });
  await basics.getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await basics.getByText("Check my confidence", { exact: true }).click();
  await basics.getByRole("checkbox", { name: "Confident: Godot debugger" }).check();
}

async function expectExistingProgress(page) {
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-02");
  await expect(page.getByRole("list", { name: "Confident", exact: true }).getByText("Godot debugger")).toBeVisible();
  await expect(page.getByText("1 of 8 checkpoints complete")).toBeVisible();
}

test("exports a versioned backup and restores both kinds of progress in another browser context", async ({ page, browser }) => {
  await setExistingProgress(page);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export progress" }).click();
  const download = await downloadPromise;
  const filename = download.suggestedFilename();
  expect(filename).toBe("godot-fieldnotes-progress.json");
  const buffer = await readFile(await download.path());
  expect(JSON.parse(buffer.toString("utf8"))).toEqual({
    format: "godot-fieldnotes-progress",
    version: 1,
    completedCheckpoints: ["checkpoint-01"],
    confidentConcepts: ["debugger"],
  });

  const destination = await browser.newContext();
  try {
    const restored = await destination.newPage();
    await restored.goto("./");
    const movement = restored.getByRole("article", { name: /Pohyb, fyzika/ });
    await movement.getByRole("checkbox", { name: "Checkpoint je dokončený" }).check();
    await chooseBackup(restored, "Importovať progres", { name: filename, mimeType: "application/json", buffer });
    await expect(restored.getByText("Progres bol obnovený zo zálohy.")).toBeVisible();
    await expect(movement.getByRole("checkbox", { name: "Checkpoint je dokončený" })).not.toBeChecked();
    await expect(restored.getByRole("link", { name: "Aktuálny checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-02");
    await expect(restored.getByRole("list", { name: "Zvládam", exact: true }).getByText("Debugger v Godote")).toBeVisible();

    await restored.getByRole("button", { name: "EN" }).click();
    await expect(restored.getByText("Progress restored from backup.")).toBeVisible();
    await expect(restored.getByRole("button", { name: "Import progress", exact: true })).toBeVisible();
    await restored.reload();
    await expect(restored.getByRole("list", { name: "Practiced", exact: true }).getByText("Godot debugger")).toBeVisible();
    await expect(restored.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-02");
  } finally {
    await destination.close();
  }
});

const invalidMessage = "This file is not a valid progress backup.";
for (const [description, contents, error] of [
  ["malformed JSON", "{not a valid JSON document", invalidMessage],
  ["the wrong format", JSON.stringify({ ...backup, format: "other-app" }), invalidMessage],
  ["a missing version", JSON.stringify({ ...backup, version: undefined }), invalidMessage],
  ["an unsupported version", JSON.stringify({ ...backup, version: 42 }), "This backup version is not supported."],
  ["an invalid checkpoint list", JSON.stringify({ ...backup, completedCheckpoints: "checkpoint-02" }), invalidMessage],
  ["an invalid concept entry", JSON.stringify({ ...backup, confidentConcepts: [21] }), invalidMessage],
  ["an unknown checkpoint", JSON.stringify({ ...backup, completedCheckpoints: ["unknown-checkpoint"] }), invalidMessage],
  ["an unknown concept", JSON.stringify({ ...backup, confidentConcepts: ["unknown-concept"] }), invalidMessage],
  ["an oversized file", JSON.stringify(backup).padEnd(64 * 1024 + 1), "The backup is too large. Choose a file no larger than 64 KiB."],
]) {
  test(`rejects ${description} without replacing current or stored progress`, async ({ page }) => {
    await setExistingProgress(page);
    await chooseBackup(page, "Import progress", backupFile(contents));
    await expect(page.getByText(error, { exact: true })).toBeVisible();
    await expectExistingProgress(page);
    await page.reload();
    await expectExistingProgress(page);
  });
}

test("translates the import controls and error after changing languages", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("button", { name: "Exportovať progres", exact: true })).toBeVisible();
  await chooseBackup(page, "Importovať progres", backupFile(JSON.stringify({ ...backup, version: 42 })));
  await expect(page.getByText("Táto verzia zálohy nie je podporovaná.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.getByText("This backup version is not supported.", { exact: true })).toBeVisible();
});

test("keeps progress if the file is unreadable and allows retrying the same file", async ({ page }) => {
  await setExistingProgress(page);
  await page.evaluate(() => {
    const read = File.prototype.text;
    let firstRead = true;
    File.prototype.text = function () {
      if (firstRead) {
        firstRead = false;
        return Promise.reject(new DOMException("Cannot read file", "NotReadableError"));
      }
      return read.call(this);
    };
  });
  const file = backupFile(JSON.stringify(backup));
  await chooseBackup(page, "Import progress", file);
  await expect(page.getByText("The backup file could not be read.", { exact: true })).toBeVisible();
  await expectExistingProgress(page);
  await chooseBackup(page, "Import progress", file);
  await expect(page.getByText("Progress restored from backup.", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
});

for (const method of ["getItem", "setItem"]) {
  test(`preserves progress if the browser blocks progress storage ${method} during restore`, async ({ page }) => {
    await setExistingProgress(page);
    await page.evaluate((method) => {
      const access = Storage.prototype[method];
      Storage.prototype[method] = function (key, ...args) {
        if (key === "godot-fieldnotes-progress") throw new DOMException("Access denied", "SecurityError");
        return access.call(this, key, ...args);
      };
    }, method);
    await chooseBackup(page, "Import progress", backupFile(JSON.stringify(backup)));
    await expect(page.getByText("Your browser could not save the backup. Your current progress is unchanged.", { exact: true })).toBeVisible();
    await expectExistingProgress(page);
    await page.reload();
    await expectExistingProgress(page);
  });
}
