const { test, expect } = require("@playwright/test");

test("keeps theory optional and links a signal example directly to its game idea", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const basics = page.getByRole("article", { name: /Godot basics/ });
  const theory = basics.getByText("Optional theory", { exact: true });
  await expect(basics.getByRole("heading", { name: "Score-attack arena", exact: true })).toBeVisible();
  await expect(basics.getByRole("heading", { name: "Signals", exact: true })).toHaveCount(0);

  await theory.click();
  await expect(basics.getByRole("heading", { name: "Signals", exact: true })).toBeVisible();
  await expect(basics.getByText(/A pickup can announce that it was collected/)).toBeVisible();
  await basics.getByText("Alternative projects (optional)", { exact: true }).click();
  await expect(basics.getByRole("heading", { name: "Score-attack arena", exact: true })).toHaveCount(0);
  await basics.getByRole("link", { name: "Score-attack arena", exact: true }).first().click();
  await expect(page).toHaveURL(/#score-attack-arena$/);
  await expect(basics.getByRole("heading", { name: "Score-attack arena", exact: true })).toBeInViewport();

  await theory.click();
  await expect(basics.getByRole("heading", { name: "Signals", exact: true })).toHaveCount(0);
  await expect(basics.getByRole("heading", { name: "Score-attack arena", exact: true })).toBeVisible();
});

test("lets a new learner read capstone theory in either language without losing their place", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("./#checkpoint-08");
  const capstoneSk = page.getByRole("article", { name: /Záverečný projekt/ });
  await expect(page.getByText("Dokončené checkpointy: 0 z 8")).toBeVisible();
  await expect(capstoneSk.getByRole("heading", { name: "RPG kapitola o troch mestách" })).toBeVisible();
  await expect(capstoneSk.getByText(/Over krátky, no úplný úsek hry/)).toBeHidden();
  await capstoneSk.getByText("Voliteľná teória", { exact: true }).click();
  await expect(capstoneSk.getByRole("heading", { name: "Malá vertikálna ukážka" })).toBeVisible();
  await expect(capstoneSk.getByText(/V jednom meste dokonči sled rozhovor/)).toBeVisible();
  await expect(capstoneSk.getByText(/Najprv si vypýtaj nápovedu/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.getByRole("button", { name: "EN" }).click();
  await expect(page).toHaveURL(/#checkpoint-08$/);
  const capstoneEn = page.getByRole("article", { name: /Capstone/ });
  await expect(capstoneEn.getByRole("heading", { name: "A small vertical slice" })).toBeVisible();
  await expect(capstoneEn.getByText(/Finish one conversation-to-quest-to-reward loop/)).toBeVisible();
  await expect(capstoneEn.getByText(/Ask for a hint first/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Current checkpoint", exact: true })).toHaveAttribute("href", "#checkpoint-01");
});

for (const locale of [
  { button: "SK", roadmap: "Roadmapa", theory: "Voliteľná teória", projects: "Tri námety na hru", concept: "Koncept", pattern: "Vzor" },
  { button: "EN", roadmap: "Roadmap", theory: "Optional theory", projects: "Three game ideas", concept: "Concept", pattern: "Pattern" },
]) {
  test(`shows a localized concept and pattern connected to every project in ${locale.button}`, async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: locale.button }).click();
    const cards = page.getByRole("region", { name: locale.roadmap, exact: true }).getByRole("article");
    await expect(cards).toHaveCount(8);

    for (const card of await cards.all()) {
      const theory = card.locator(".checkpoint-explainers");
      const ideas = card.getByRole("list", { name: locale.projects, exact: true });
      await expect(theory.getByRole("heading")).toHaveCount(0);
      if (!(await ideas.isVisible())) await card.locator(".checkpoint-projects > summary").click();
      const titles = await ideas.getByRole("heading").allTextContents();
      await expect(ideas.getByRole("heading")).toHaveCount(3);

      await theory.getByText(locale.theory, { exact: true }).click();
      await expect(theory.getByText(locale.concept, { exact: true })).toBeVisible();
      await expect(theory.getByText(locale.pattern, { exact: true })).toBeVisible();
      await expect(theory.getByRole("heading", { level: 4 })).toHaveCount(2);
      for (const title of titles) await expect(theory.getByRole("link", { name: title, exact: true })).toHaveCount(2);
      const explanations = await theory.locator(".explainer-purpose").allTextContents();
      expect(explanations.filter((text) => text.trim())).toHaveLength(2);
      const examples = await theory.locator("li span").allTextContents();
      expect(examples.filter((text) => text.trim())).toHaveLength(6);
    }
  });
}
