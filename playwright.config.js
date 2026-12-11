const { defineConfig } = require("@playwright/test");

const baseURL = "http://127.0.0.1:4173/godot-tutorial/";

module.exports = defineConfig({
  testDir: "./tests/browser",
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? 1 : undefined,
  use: { baseURL },
  webServer: {
    command: "node tests/serve-site.cjs",
    url: baseURL,
  },
});
