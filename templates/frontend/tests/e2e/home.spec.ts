import { test, expect } from "@playwright/test";

test("home page renders main heading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("__PROJECT_NAME__");
});
