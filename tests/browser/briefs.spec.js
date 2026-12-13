const { test, expect } = require("@playwright/test");

test("the three Windows briefs stay open and translate together on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const briefs = page.locator(".project-brief");
  await expect(briefs).toHaveCount(3);
  const english = [];
  for (const brief of await briefs.all()) {
    await brief.getByText("Project brief", { exact: true }).click();
    await expect(brief.locator("dt")).toHaveText([
      "Design and scope", "Prepare artwork", "Build and practise", "Playtest", "Polish", "Windows export",
    ]);
    if (english.length === 0) {
      await expect(brief.getByRole("link")).toHaveAttribute("href", "./arena.zip");
    } else {
      await expect(brief.getByRole("link", { name: "Kenney Pixel Pack" })).toHaveAttribute("href", "https://kenney.nl/assets/pixel-pack");
      await expect(brief.getByText(/CC0/)).toBeVisible();
    }
    english.push(await brief.locator("dd").allTextContents());
  }
  await expect(page.getByText(/First project · Score-attack/)).toBeVisible();
  await page.getByRole("button", { name: "SK" }).click();
  for (const [index, brief] of (await briefs.all()).entries()) {
    await expect(brief.locator("dl")).toBeVisible();
    await expect(brief.locator("dt")).toHaveText([
      "Návrh a rozsah", "Príprava grafiky", "Tvorba a nácvik", "Herný test", "Doladenie", "Export pre Windows",
    ]);
    const translated = await brief.locator("dd").allTextContents();
    expect(translated).toHaveLength(7);
    translated.forEach((text, step) => {
      expect(text.trim()).toBeTruthy();
      expect(text).not.toEqual(english[index][step]);
    });
  }
  await expect(page.getByText(/Prvý projekt · Praktický/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("arena practice steps, hint requests and asset download work in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const guide = page.locator(".arena-guide");
  await guide.getByText(/First project/).click();
  await guide.getByText("How to ask for a hint").click();
  await expect(guide.getByText(/First ask where to look/)).toBeVisible();
  const steps = guide.locator("li");
  await expect(steps).toHaveCount(8);
  await expect(steps.locator("details")).toHaveCount(24);
  const first = steps.first();
  for (const label of ["Hint", "Compare approaches", "Spoiler · Diagnostic check"]) {
    await first.getByText(label, { exact: true }).press("Enter");
  }
  await expect(first.getByText(/Walk through scores/)).toBeVisible();
  const english = await steps.locator("span, p").allTextContents();
  await expect(guide.getByRole("link", { name: /Download sprites/ })).toHaveAttribute("href", "./arena.zip");
  await page.getByRole("button", { name: "SK" }).click();
  await expect(guide.getByText(/Najprv sa opýtaj/)).toBeVisible();
  await expect(steps.last()).toContainText("Windows Desktop");
  await expect(first.getByText(/Prejdi si skóre/)).toBeVisible();
  await expect(first.locator("summary")).toHaveText(["Nápoveda", "Porovnanie prístupov", "Spojler · Kontrola"]);
  for (const [i, step] of (await steps.locator("span, p").allTextContents()).entries()) {
    expect(step.trim()).toBeTruthy();
    expect(step).not.toEqual(english[i]);
  }
  const download = page.waitForEvent("download");
  await guide.getByRole("link", { name: /Stiahnuť grafiku/ }).click();
  const bytes = await require("node:fs/promises").readFile(await (await download).path());
  for (const file of ["player.svg", "enemy.svg", "pickup.svg", "pickup.wav", "hit.wav", "CREDITS.md"]) {
    expect(bytes.includes(Buffer.from(file))).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
