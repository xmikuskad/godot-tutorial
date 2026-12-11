const { test, expect } = require("@playwright/test");

test("lists the eight checkpoints in order and lets the learner open the capstone directly", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();

  const index = page.getByRole("navigation", { name: "Checkpoint index" });
  await expect(index.getByRole("link")).toHaveText([
    "01 Godot basics and your first complete loop",
    "02 Movement, physics, input, and game feel",
    "03 Worlds, levels, cameras, and interaction",
    "04 Combat, enemies, and state-driven behavior",
    "05 Game data, UI, progression, and saving",
    "06 Architecture, reuse, and debugging",
    "07 Quality, accessibility, and release",
    "08 Capstone: a complete 2D game",
  ]);
  await expect(index.getByRole("link", { name: /Godot basics/ })).toHaveAttribute("aria-current", "step");
  await index.getByRole("link", { name: /Capstone/ }).click();
  await expect(page).toHaveURL(/#checkpoint-08$/);
  const capstone = page.getByRole("article", { name: "Capstone: a complete 2D game" });
  await expect(capstone.getByRole("heading", { name: "Three-town RPG chapter" })).toBeVisible();
  await expect(capstone.getByRole("list", { name: "Concepts in this checkpoint" }).getByText("Playthrough testing")).toBeVisible();
});

const expectedPlatforms = [
  ["Windows", "Windows", "Windows"],
  ["Android", "Windows", "Windows"],
  ["Windows", "Windows", "Android"],
  ["Windows", "Android", "Windows"],
  ["Windows", "Android", "Windows"],
  ["Windows", "Windows", "Windows"],
  ["Android", "Windows", "Windows"],
  ["Windows", "Android", "Windows"],
];

const roadmapLocales = [
  {
    language: "EN",
    roadmap: "Roadmap",
    concepts: "Concepts in this checkpoint",
    patterns: "Patterns and approaches",
    options: "Three game ideas",
    detours: "Optional detours",
    preferred: /idle|rpg|platformer|roguelike|tower defense/i,
    genres: [
      ["Arcade survival", "Platformer", "Grid puzzle"],
      ["Platformer", "Arcade navigation", "Physics arcade"],
      ["Platform adventure", "Tower defense", "Adventure puzzle"],
      ["Roguelike", "Stealth puzzle", "Action duel"],
      ["RPG", "Idle", "Narrative mystery"],
      ["Deckbuilding roguelike", "Management simulation", "Puzzle platformer"],
      ["Idle", "Platformer", "Puzzle adventure"],
      ["RPG", "Roguelike", "Tower defense"],
    ],
  },
  {
    language: "SK",
    roadmap: "Roadmapa",
    concepts: "Koncepty v tomto checkpointe",
    patterns: "Vzory a prístupy",
    options: "Tri námety na hru",
    detours: "Voliteľné odbočky",
    preferred: /idle|rpg|skákačka|roguelike|tower defense/i,
    genres: [
      ["Arkádové prežitie", "Skákačka", "Hlavolam na mriežke"],
      ["Skákačka", "Arkádová navigácia", "Fyzikálna arkáda"],
      ["Skákacia adventúra", "Tower defense", "Dobrodružný hlavolam"],
      ["Roguelike", "Plíživý hlavolam", "Akčný duel"],
      ["RPG", "Idle", "Príbehová detektívka"],
      ["Kartový roguelike", "Manažérska simulácia", "Logická skákačka"],
      ["Idle", "Skákačka", "Logická adventúra"],
      ["RPG", "Roguelike", "Tower defense"],
    ],
  },
];

for (const locale of roadmapLocales) {
  test(`shows three distinct projects with one target each in every ${locale.language} checkpoint`, async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: locale.language }).click();
    const roadmap = page.getByRole("region", { name: locale.roadmap, exact: true });
    const checkpoints = roadmap.getByRole("article");
    await expect(checkpoints).toHaveCount(8);

    for (let checkpoint = 0; checkpoint < 8; checkpoint++) {
      const card = checkpoints.nth(checkpoint);
      await expect(card.getByRole("list", { name: locale.concepts })).toBeVisible();
      await expect(card.getByRole("list", { name: locale.concepts }).getByRole("listitem").first()).not.toBeEmpty();
      await expect(card.getByText(locale.patterns, { exact: true })).toBeVisible();
      await expect(card.locator(".checkpoint-description")).not.toBeEmpty();
      await expect(card.locator(".checkpoint-patterns span")).not.toBeEmpty();

      const options = card.getByRole("list", { name: locale.options, exact: true });
      if (checkpoint !== 0) await card.getByText(locale.options, { exact: true }).click();
      await expect(options.getByRole("listitem")).toHaveCount(3);

      for (let option = 0; option < 3; option++) {
        const pitch = options.getByRole("listitem").nth(option);
        await expect(pitch.getByRole("heading")).not.toBeEmpty();
        await expect(pitch.getByText(locale.genres[checkpoint][option], { exact: true })).toBeVisible();
        await expect(pitch.getByText(expectedPlatforms[checkpoint][option], { exact: true })).toBeVisible();
        await expect(pitch.getByText(/^(Windows|Android)$/)).toHaveCount(1);
      }

      const genres = await options.locator(".project-genre").allTextContents();
      expect(new Set(genres).size).toBe(3);
      expect(genres.some((genre) => locale.preferred.test(genre))).toBe(true);
      const loops = await options.locator(".project-loop").allTextContents();
      expect(loops.filter((loop) => loop.trim()).length).toBe(3);
      expect(new Set(loops).size).toBe(3);
    }

    await expect(roadmap.getByRole("heading", { name: locale.detours })).toBeVisible();
  });
}

test("a shared link opens a later checkpoint and keeps its project options open through translation", async ({ page }) => {
  await page.goto("./#checkpoint-02");
  await expect(page.getByRole("heading", { name: "Pohyb, fyzika, ovládanie a odozva hry" })).toBeInViewport();
  await expect(page.getByRole("heading", { name: "Výstup do oblakov jedným palcom" })).toBeVisible();
  await expect(page.getByText(/Vyskakuj na pohyblivé plošiny/)).toBeVisible();

  await page.getByRole("button", { name: "EN" }).click();
  await expect(page).toHaveURL(/#checkpoint-02$/);
  await expect(page.getByRole("heading", { name: "One-thumb sky climber" })).toBeVisible();
  await expect(page.getByText(/Climb moving platforms with simple touch controls/)).toBeVisible();
});
