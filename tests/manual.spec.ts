import { test, expect } from "@playwright/test";

test("ensure user manual available before login", async ({ page }) => {
  // 1. Navigate to splash page.
  await page.goto("/");

  // 2. Click the user-manual link and wait for the opened window
  const [newPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.click('a[href="/user-manual.html"]'),
  ]);

  //3. Assert that we are on the user manual page
  await expect(newPage).toHaveURL("/user-manual.html");
  await expect(newPage.getByText("Help & User Guide").first()).toBeVisible();
});
