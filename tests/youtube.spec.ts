import { test, expect } from "@playwright/test";

test("YouTube loads and search works", async ({ page }) => {
  await page.goto("https://www.youtube.com/");
  await expect(page).toHaveTitle(/YouTube/);

  await page.getByRole("textbox", { name: /search/i }).fill("playwright");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/results?search_query=playwright");
  const videoCount = await page.locator("ytd-video-renderer").count();
  expect(videoCount).toBeGreaterThan(0);
});
