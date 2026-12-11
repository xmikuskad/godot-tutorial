const { test, expect } = require("@playwright/test");

test("the release checkpoint links to optional publishing guides without requiring publication", async ({ page }) => {
  await page.goto("./#checkpoint-07");
  await page.getByRole("button", { name: "EN" }).click();
  const checkpoint = page.getByRole("article", { name: "Quality, accessibility, and release" });
  await checkpoint.getByRole("link", { name: "Optional publishing guides" }).click();
  await expect(page).toHaveURL(/#publishing$/);
  const publishing = page.getByRole("region", { name: "Optional publishing guides" });
  await expect(publishing.getByText("Publishing is optional. A tested export is enough to complete a checkpoint.")).toBeVisible();
  await expect(publishing.getByRole("heading", { name: "Export a Windows build" })).toHaveCount(0);
  await expect(publishing.getByRole("heading", { name: "Prepare and sign the AAB" })).toHaveCount(0);

  await checkpoint.getByRole("checkbox", { name: "Checkpoint complete" }).check();
  await expect(page.getByText("1 of 8 checkpoints complete")).toBeVisible();
});

test("the Windows checklist covers packaging, testing, listing, and a public itch.io download", async ({ page }) => {
  await page.goto("./#publishing");
  await page.getByRole("button", { name: "EN" }).click();
  const windows = page.locator("#windows-itchio");
  const summary = windows.getByText("Optional Windows release on itch.io", { exact: true });
  await summary.click();
  await expect(windows.getByRole("heading")).toHaveText([
    "Export a Windows build",
    "Test the exact ZIP",
    "Set up the itch.io page",
    "Publish and verify the download",
  ]);
  await expect(windows.getByText(/\.exe and its \.pck/)).toBeVisible();
  await expect(windows.getByText(/clean Windows account.*Code signing is optional/)).toBeVisible();
  await expect(windows.getByText(/Create a downloadable project as a draft.*mark it as Windows/)).toBeVisible();
  await expect(windows.getByText(/visibility|switch the page to Public/)).toBeVisible();
  await expect(windows.getByRole("link", { name: "Godot: Code signing setup" })).toHaveAttribute(
    "href", "https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_windows.html#code-signing",
  );
  await expect(windows.getByRole("link", { name: "itch.io: Create and publish a project page" })).toHaveAttribute(
    "href", "https://itch.io/docs/creators/getting-started",
  );
  await summary.click();
  await expect(windows.getByRole("heading")).toHaveCount(0);
});

test("the Android checklist covers both test devices, signing, store materials, and policy gates", async ({ page }) => {
  await page.goto("./#publishing");
  await page.getByRole("button", { name: "EN" }).click();
  const android = page.locator("#android-google-play");
  await android.getByText("Optional Android release on Google Play", { exact: true }).click();
  await expect(android.getByRole("heading")).toHaveText([
    "Test an APK locally",
    "Prepare and sign the AAB",
    "Prepare the store listing and declarations",
    "Check current release policies",
    "Test through Google Play, then submit",
  ]);
  await expect(android.getByText(/APK on both the Android emulator and a physical device/)).toBeVisible();
  await expect(android.getByText(/\.aab.*non-debug upload key.*app signing key/)).toBeVisible();
  await expect(android.getByText(/app icon, feature graphic, screenshots, support contact.*privacy policy.*Data safety/)).toBeVisible();
  await expect(android.getByText(/API 36.*16 KB memory page sizes/)).toBeVisible();
  await expect(android.getByText(/12 testers.*14 days.*production access/)).toBeVisible();
  await expect(android.getByRole("link", { name: "Android Developers: Play App Signing and keys" })).toHaveAttribute(
    "href", "https://developer.android.com/studio/publish/app-signing",
  );
  await expect(android.getByRole("link", { name: "Google Play: Target API requirements" })).toHaveAttribute(
    "href", "https://support.google.com/googleplay/android-developer/answer/11926878",
  );
  await expect(android.getByRole("link", { name: "Google Play: Testing requirements for personal accounts" })).toHaveAttribute(
    "href", "https://support.google.com/googleplay/android-developer/answer/14151465",
  );
});

test("both guides keep their steps, official references, and open state in either language on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("./#publishing");
  const publishingSk = page.getByRole("region", { name: "Voliteľné návody na vydanie" });
  await expect(publishingSk.getByText("Vydanie hry je voliteľné. Na dokončenie checkpointu stačí otestovaný export.")).toBeVisible();
  const windows = page.locator("#windows-itchio");
  const android = page.locator("#android-google-play");
  await windows.getByText("Voliteľné vydanie pre Windows na itch.io", { exact: true }).click();
  await android.getByText("Voliteľné vydanie pre Android na Google Play", { exact: true }).click();
  await expect(windows.getByRole("heading")).toHaveText([
    "Vytvor export pre Windows", "Otestuj presne ten ZIP archív", "Priprav stránku na itch.io", "Zverejni stránku a over stiahnutie",
  ]);
  await expect(android.getByRole("heading")).toHaveText([
    "Otestuj APK lokálne", "Priprav a podpíš AAB", "Priprav stránku v obchode a vyhlásenia",
    "Skontroluj aktuálne pravidlá vydania", "Otestuj cez Google Play a pošli na kontrolu",
  ]);
  await expect(windows.getByText(/čistom konte vo Windows.*Podpisovanie kódu/)).toBeVisible();
  await expect(android.getByText(/12 testerov.*14 dní/)).toBeVisible();
  const officialLinks = (region) => region.getByRole("link").evaluateAll((links) => links.map((link) => link.href));
  const linksSk = await officialLinks(publishingSk);
  expect(new Set(linksSk.map((url) => new URL(url).hostname))).toEqual(new Set([
    "itch.io", "docs.godotengine.org", "developer.android.com", "support.google.com",
  ]));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.getByRole("button", { name: "EN" }).click();
  const publishingEn = page.getByRole("region", { name: "Optional publishing guides" });
  await expect(windows.getByRole("heading", { name: "Export a Windows build" })).toBeVisible();
  await expect(android.getByRole("heading", { name: "Prepare and sign the AAB" })).toBeVisible();
  expect(await officialLinks(publishingEn)).toEqual(linksSk);
  await expect(page).toHaveURL(/#publishing$/);
});
