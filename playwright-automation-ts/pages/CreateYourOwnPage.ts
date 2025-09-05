import { Page } from "@playwright/test";

export class CreateYourOwnPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addRandomBurgerToppings(min = 5, max = 6) {
    const options = this.page.locator("input[type='radio'], input[type='checkbox']");
    const total = await options.count();

    const randomCount = Math.floor(Math.random() * (max - min + 1)) + min;

    for (let i = 0; i < randomCount; i++) {
      const randomIndex = Math.floor(Math.random() * total);
      const el = options.nth(randomIndex);
      if (await el.isVisible()) {
        await el.check();
      }
    }

    await this.page.getByRole("button", { name: /Add to Cart/ }).click();
  }
}
