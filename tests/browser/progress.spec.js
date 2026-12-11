const { test, expect } = require("@playwright/test");

test("completion advances to the first incomplete checkpoint and marks concepts practiced after reopening", async ({ page, context }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const index = page.getByRole("navigation", { name: "Checkpoint index" });
  const basics = page.getByRole("article", { name: "Godot basics and your first complete loop" });
  const movement = page.getByRole("article", { name: "Movement, physics, input, and game feel" });
  const overview = page.getByRole("complementary", { name: "Progress overview" });

  await expect(index.getByRole("link", { name: /Godot basics/ })).toHaveAttribute("aria-current", "step");
  await expect(overview.getByText("0 of 8 checkpoints complete")).toBeVisible();
  await movement.getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(index.getByRole("link", { name: /Godot basics/ })).toHaveAttribute("aria-current", "step");
  await basics.getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(index.getByRole("link", { name: /Worlds, levels/ })).toHaveAttribute("aria-current", "step");
  await expect(overview.getByText("2 of 8 checkpoints complete")).toBeVisible();
  await expect(overview.getByRole("list", { name: "Practiced", exact: true }).getByText("Godot debugger")).toBeVisible();

  await page.reload();
  await expect(basics.getByRole("checkbox", { name: "Checkpoint complete" })).toBeChecked();
  await expect(movement.getByRole("checkbox", { name: "Checkpoint complete" })).toBeChecked();

  const reopened = await context.newPage();
  await reopened.goto("./");
  await expect(reopened.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-03");
  await expect(reopened.getByRole("complementary", { name: "Progress overview" }).getByText("2 of 8 checkpoints complete")).toBeVisible();
});

test("practiced and confident stay independent when progress changes and the page is translated", async ({ page }) => {
  await page.goto("./#checkpoint-01");
  const basicsSk = page.getByRole("article", { name: "Godot základy a prvá dokončená slučka" });
  const overviewSk = page.getByRole("complementary", { name: "Prehľad progresu" });
  await basicsSk.getByText("Zhodnotiť, čo zvládam", { exact: true }).click();
  await basicsSk.getByRole("checkbox", { name: "Zvládam: Debugger v Godote" }).check();
  await expect(overviewSk.getByText("Zatiaľ nemáš precvičené žiadne koncepty.")).toBeVisible();
  await expect(overviewSk.getByRole("list", { name: "Zvládam", exact: true }).getByText("Debugger v Godote")).toBeVisible();

  await basicsSk.getByRole("checkbox", { name: "Checkpoint je dokončený" }).check();
  await expect(overviewSk.getByRole("list", { name: "Precvičené", exact: true }).getByText("Debugger v Godote")).toBeVisible();
  await page.getByRole("button", { name: "EN" }).click();
  await expect(page).toHaveURL(/#checkpoint-01$/);
  const basicsEn = page.getByRole("article", { name: "Godot basics and your first complete loop" });
  const overviewEn = page.getByRole("complementary", { name: "Progress overview" });
  const confidence = basicsEn.getByRole("checkbox", { name: "Confident: Godot debugger" });
  await expect(confidence).toBeChecked();
  await confidence.uncheck();
  await expect(overviewEn.getByText("No concepts marked confident yet.")).toBeVisible();
  await expect(overviewEn.getByRole("list", { name: "Practiced", exact: true }).getByText("Godot debugger")).toBeVisible();

  await confidence.check();
  await basicsEn.getByRole("checkbox", { name: "Checkpoint complete" }).uncheck();
  await expect(overviewEn.getByText("No practiced concepts yet.")).toBeVisible();
  await expect(overviewEn.getByRole("list", { name: "Confident", exact: true }).getByText("Godot debugger")).toBeVisible();
  await page.reload();
  await expect(overviewEn.getByRole("list", { name: "Confident", exact: true }).getByText("Godot debugger")).toBeVisible();
  await expect(basicsEn.getByRole("checkbox", { name: "Checkpoint complete" })).not.toBeChecked();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
});

test("displays a finished roadmap and resumes the appropriate checkpoint when completion is cleared", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const index = page.getByRole("navigation", { name: "Checkpoint index" });
  const overview = page.getByRole("complementary", { name: "Progress overview" });
  for (const completion of await page.getByRole("checkbox", { name: "Checkpoint complete", exact: true }).all()) {
    await completion.check();
  }
  await expect(index.locator('[aria-current="step"]')).toHaveCount(0);
  await expect(overview.getByText("8 of 8 checkpoints complete")).toBeVisible();
  await expect(overview.getByText("All checkpoints complete.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Review the roadmap" })).toHaveAttribute("href", "#roadmap");
  await index.getByRole("link", { name: /Combat, enemies/ }).click();
  await expect(page).toHaveURL(/#checkpoint-04$/);
  const combat = page.getByRole("article", { name: "Combat, enemies, and state-driven behavior" });
  await combat.getByRole("checkbox", { name: "Checkpoint complete" }).uncheck();
  await expect(index.getByRole("link", { name: /Combat, enemies/ })).toHaveAttribute("aria-current", "step");
});

test("keeps the most recent checkpoint progress in sync across open tabs", async ({ page, context }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const other = await context.newPage();
  await other.goto("./");
  await page.getByRole("article", { name: /Godot basics/ }).getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(other.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-02");
  await other.getByRole("article", { name: /Movement, physics/ }).getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-03");
  await expect(page.getByText("2 of 8 checkpoints complete")).toBeVisible();
});

for (const [description, serialized] of [
  ["corrupt", "{invalid JSON"],
  ["unsupported", '{"version":99,"completedCheckpoints":["checkpoint-01"],"confidentConcepts":[]}'],
]) {
  test(`shows a usable roadmap when stored progress is ${description}`, async ({ page }) => {
    await page.addInitScript((data) => localStorage.setItem("godot-fieldnotes-progress", data), serialized);
    await page.goto("./");
    await expect(page.getByText("Dokončené checkpointy: 0 z 8")).toBeVisible();
    await expect(page.getByRole("link", { name: "Aktuálny checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
    await page.getByRole("article", { name: /Godot základy/ }).getByRole("checkbox", { name: "Checkpoint je dokončený" }).check();
    await expect(page.getByText("Dokončené checkpointy: 1 z 8")).toBeVisible();
  });
}

test("counts recognized progress only once when saved identifiers repeat or no longer exist", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("godot-fieldnotes-progress", JSON.stringify({
      version: 1,
      completedCheckpoints: ["checkpoint-02", "checkpoint-02", "removed-checkpoint"],
      confidentConcepts: ["debugger", "removed-concept", "debugger"],
    }));
  });
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const overview = page.getByRole("complementary", { name: "Progress overview" });
  const practiced = overview.getByRole("list", { name: "Practiced", exact: true });
  await expect(overview.getByText("1 of 8 checkpoints complete")).toBeVisible();
  await expect(practiced.getByText("Camera follow", { exact: true })).toHaveCount(1);
  await expect(overview.getByRole("list", { name: "Confident", exact: true }).getByRole("listitem")).toHaveText(["Godot debugger"]);
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
  await page.getByRole("article", { name: /Godot basics/ }).getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(overview.getByText("2 of 8 checkpoints complete")).toBeVisible();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-03");
});

test("keeps progress usable without replacing saved progress it cannot read", async ({ page, context }) => {
  await page.addInitScript(() => {
    localStorage.setItem("godot-fieldnotes-progress", JSON.stringify({
      version: 1,
      completedCheckpoints: ["checkpoint-02"],
      confidentConcepts: ["debugger"],
    }));
    const read = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) {
      if (key === "godot-fieldnotes-progress") throw new DOMException("Access denied", "SecurityError");
      return read.call(this, key);
    };
  });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const warning = page.getByText("Your browser could not save progress. Changes will stay in this tab only.");
  await expect(warning).toBeVisible();
  await page.getByRole("article", { name: /Godot basics/ }).getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-02");
  await expect(warning).toBeVisible();
  expect(pageErrors).toEqual([]);

  const readableTab = await context.newPage();
  await readableTab.goto("./");
  await expect(readableTab.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
  await expect(readableTab.getByRole("article", { name: /Movement, physics/ }).getByRole("checkbox", { name: "Checkpoint complete" })).toBeChecked();
  await expect(readableTab.getByRole("list", { name: "Confident", exact: true }).getByText("Godot debugger")).toBeVisible();
});

test("keeps changes usable on the open page when the browser will not save progress", async ({ page }) => {
  await page.addInitScript(() => {
    const save = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "godot-fieldnotes-progress") throw new DOMException("Access denied", "SecurityError");
      save.call(this, key, value);
    };
  });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  for (const name of [/Godot basics/, /Movement, physics/]) {
    await page.getByRole("article", { name }).getByRole("checkbox", { name: "Checkpoint complete" }).check();
  }
  await expect(page.getByText("Your browser could not save progress. Changes will stay in this tab only.")).toBeVisible();
  await expect(page.getByText("2 of 8 checkpoints complete")).toBeVisible();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-03");
  expect(pageErrors).toEqual([]);
});
