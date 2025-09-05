import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",   // <-- only points to test folder
  fullyParallel: true,
  retries: 1,
  workers: "50%",
  timeout: 30000,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    baseURL: "https://dev.smashburger.com",
    trace: "on-first-retry",
  },
  reporter: [["list"], ["html"]],
});
