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
    await expect(brief.getByRole("link", { name: "Kenney Pixel Pack" })).toHaveAttribute("href", "https://kenney.nl/assets/pixel-pack");
    await expect(brief.getByText(/CC0/)).toBeVisible();
    english.push(await brief.locator("dd").allTextContents());
  }
  await expect(page.getByText(/give your preferred order/)).toBeVisible();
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
  await expect(page.getByText(/v akom poradí/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
