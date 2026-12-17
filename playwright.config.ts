import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  reporter: "list",
  // Uses the installed Google Chrome; run `npx playwright install` and drop `channel` to use bundled Chromium.
  use: { baseURL: "http://localhost:3123", channel: "chrome" },
  webServer: { command: "npm run build && npx next start -p 3123", port: 3123, reuseExistingServer: true, timeout: 180_000 },
  projects: [
    { name: "mobile", use: { ...devices["iPhone 13"], browserName: "chromium", channel: "chrome" } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
