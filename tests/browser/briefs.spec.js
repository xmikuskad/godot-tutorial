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
  await expect(page.getByText(/No project is selected yet/)).toBeVisible();
  await expect(page.locator("#checkpoint-01 .checkpoint-projects > summary")).toHaveText("Choose your first project");
  await expect(page.locator("#score-attack-arena .arena-guide figure")).toBeHidden();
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
  await expect(page.getByText(/Zatiaľ nemáš vybraný projekt/)).toBeVisible();
  await expect(page.locator("#checkpoint-01 .checkpoint-projects > summary")).toHaveText("Vyber si prvý projekt");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("arena practice steps, hint requests and asset download work in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("./");
  await page.getByRole("button", { name: "EN" }).click();
  const guide = page.locator(".arena-guide");
  const projectOptions = page.locator("#checkpoint-01 .checkpoint-projects");
  if (!(await projectOptions.locator(".project-list").isVisible())) {
    await projectOptions.locator(":scope > summary").click();
  }
  await expect(projectOptions.locator(".project-list > li")).toHaveCount(3);
  await expect(guide.locator("figure")).toBeHidden();
  await guide.locator(":scope > summary").click();
  await expect(guide.locator("li")).toHaveCount(8);
  await expect(guide.locator("li").first()).toBeVisible();
  await expect(guide.locator("li").last()).toBeVisible();
  await guide.getByText("How to ask for a hint").click();
  await expect(guide.getByText(/First ask where to look/)).toBeVisible();
  const steps = guide.locator("li");
  await expect(steps).toHaveCount(8);
  await expect(steps.locator("details")).toHaveCount(24);
  const image = guide.locator("figure img");
  await expect(image).toHaveAttribute("src", "./assets/score-arena-concept.png");
  await expect(image).toHaveAttribute("alt", /cyan arrow.*gold diamonds/);
  await expect(guide.locator("figcaption")).toContainText("Illustrative visual target");
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
  const topics = [
    ["Node2D"],
    ["CharacterBody2D", "Sprite2D", "CollisionShape2D"],
    ["_physics_process()", "Input.get_vector()", "velocity", "move_and_slide()"],
    ["Area2D", "CollisionShape2D", "body_entered", "collision_mask", "Label.text", "call_deferred()"],
    ["Timer.timeout", "wait_time", "PackedScene.instantiate()", "Node.add_child()", "VisibleOnScreenNotifier2D", "screen_exited", "queue_free()"],
    ["SceneTree.reload_current_scene()", "Debugger"],
    ["CanvasLayer", "Control", "Label", "AudioStreamPlayer"],
    ["Windows Desktop", "Export Project", ".pck"],
  ];
  const references = [
    ["tutorials/best_practices/scene_organization", "classes/class_node2d"],
    ["getting_started/step_by_step/nodes_and_scenes", "classes/class_node", "classes/class_characterbody2d", "classes/class_sprite2d", "classes/class_collisionshape2d"],
    ["classes/class_characterbody2d", "classes/class_input"],
    ["classes/class_area2d", "classes/class_collisionobject2d", "classes/class_collisionshape2d", "classes/class_node", "classes/class_label", "getting_started/step_by_step/signals"],
    ["classes/class_timer", "classes/class_packedscene", "classes/class_node", "classes/class_visibleonscreennotifier2d", "classes/class_area2d"],
    ["classes/class_scenetree", "tutorials/scripting/debug/debugger_panel"],
    ["classes/class_canvaslayer", "classes/class_control", "classes/class_label", "classes/class_audiostreamplayer"],
    ["tutorials/export/exporting_projects", "tutorials/export/exporting_for_windows"],
  ];
  async function checkStages() {
    for (const [index, stage] of (await steps.all()).entries()) {
      for (const topic of topics[index]) await expect(stage.locator(":scope > p")).toContainText(topic);
      const links = await stage.locator("a").evaluateAll(nodes => nodes.map(node => node.href));
      expect(links).toEqual(references[index].map(path => `https://docs.godotengine.org/en/4.7/${path}.html`));
    }
  }
  await checkStages();
  const first = steps.first();
  for (const label of ["Hint", "Compare approaches", "Spoiler · Diagnostic check"]) {
    await first.getByText(label, { exact: true }).press("Enter");
  }
  await expect(first.getByText(/Walk through scores/)).toBeVisible();
  const english = await steps.locator("span, p").allTextContents();
  await expect(guide.getByRole("link", { name: /Download sprites/ })).toHaveAttribute("href", "./arena.zip");
  await page.getByRole("button", { name: "SK" }).click();
  await expect(guide.getByText(/Najprv sa opýtaj/)).toBeVisible();
  await expect(guide.locator(":scope > summary")).toHaveText("Pozrieť podrobný návod pre arénu na skóre");
  await expect(image).toHaveAttribute("alt", /Tyrkysová šípka.*zlatými kosoštvorcami/);
  await expect(guide.locator("figcaption")).toContainText("Ilustračný návrh");
  await checkStages();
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
