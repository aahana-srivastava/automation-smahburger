import { test, expect } from "@playwright/test";

test("mock missing cart item image", async ({ page }) => {
  await page.route("**/cart*", async route => {
    const response = await route.fetch();
    let body = await response.text();
    body = body.replace(/"image":null/g, `"image":"https://via.placeholder.com/150"`);
    route.fulfill({ response, body });
  });

  await page.goto("https://dev.smashburger.com/cart");
  const img = page.locator("img").first();
  await expect(img).toBeVisible();
});
