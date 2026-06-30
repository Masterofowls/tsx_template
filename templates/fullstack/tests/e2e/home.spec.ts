import { test, expect } from "@playwright/test";

test("web app renders heading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("__PROJECT_NAME__");
});
