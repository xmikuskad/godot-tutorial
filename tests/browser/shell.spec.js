const { test, expect } = require("@playwright/test");

test("switches the full shell to English without leaving the current checkpoint", async ({ page }) => {
  await page.goto("./");
  const nav = page.getByRole("navigation", { name: "Hlavná navigácia" });
  await nav.getByRole("link", { name: "Aktuálny checkpoint" }).click();
  await expect(page).toHaveURL(/#checkpoint-01$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "sk");
  await expect(page.getByRole("heading", { name: "Godot základy a prvá dokončená slučka" })).toBeVisible();

  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.getByRole("button", { name: "EN", pressed: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "SK", pressed: false })).toBeVisible();
  await expect(page).toHaveURL(/#checkpoint-01$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle(/2D game development/);
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Roadmap" })).toBeVisible();
  const roadmap = page.getByRole("region", { name: "Roadmap", exact: true });
  await expect(roadmap.getByRole("heading", { name: "Godot basics and your first complete loop" })).toBeVisible();

  await page.reload();
  await expect(page).toHaveURL(/#checkpoint-01$/);
  await expect(page.getByRole("button", { name: "EN", pressed: true })).toBeVisible();
  await expect(roadmap).toBeVisible();

  await page.getByRole("button", { name: "SK" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "sk");
  await expect(page.getByRole("region", { name: "Roadmapa", exact: true })).toBeVisible();
  await expect(page).toHaveURL(/#checkpoint-01$/);
});

test("falls back to Slovak when the saved language is invalid", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("godot-fieldnotes-language", "constructor"));
  await page.goto("./");

  await expect(page.locator("html")).toHaveAttribute("lang", "sk");
  await expect(page.getByRole("button", { name: "SK", pressed: true })).toBeVisible();
  await expect(page).toHaveTitle(/2D vývoj hier/);
});

test("switches languages when the browser blocks local storage", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Access denied", "SecurityError");
      },
    });
  });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("./");
  await expect(page.getByRole("button", { name: "SK", pressed: true })).toBeVisible();
  await page.getByRole("button", { name: "EN" }).click();
  await expect(page.getByRole("region", { name: "Roadmap", exact: true })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

for (const width of [320, 390, 768, 820, 1024, 1265, 1440]) {
  test(`the headline fits both languages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 714 });
    await page.goto("./");
    for (const language of ["SK", "EN"]) {
      await page.getByRole("button", { name: language, exact: true }).click();
      const heading = page.getByRole("heading", { level: 1 });
      const lines = await heading.evaluate((element) =>
        Math.round(element.getBoundingClientRect().height / parseFloat(getComputedStyle(element).lineHeight)));
      expect(lines).toBeGreaterThanOrEqual(2);
      expect(lines).toBeLessThanOrEqual(width < 760 ? 3 : 2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

for (const viewport of [{ width: 320, height: 740 }, { width: 1440, height: 900 }]) {
  test(`navigation and the current checkpoint fit on a ${viewport.width}px screen`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const response = await page.goto("./");
    expect(response.status()).toBe(200);

    const skipLink = page.getByRole("link", { name: "Preskočiť na obsah" });
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);

    const nav = page.getByRole("navigation", { name: "Hlavná navigácia" });
    await nav.getByRole("link", { name: "Roadmapa" }).click();
    await expect(page).toHaveURL(/#roadmap$/);
    const current = page.getByRole("region", { name: "Roadmapa", exact: true })
      .getByText("Aktuálne", { exact: true }).filter({ visible: true });
    await expect(current).toHaveCount(1);
    await expect(page.getByRole("button", { name: "EN" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  });
}
