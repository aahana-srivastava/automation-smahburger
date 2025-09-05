import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator("h1, h2"); // flexible: looks for header text
  }

  async verifyCheckoutPage() {
    await this.page.waitForSelector("h1, h2");
  }
}
