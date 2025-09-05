import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly acceptCookiesBtn: Locator;
  readonly startOrderLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesBtn = page.getByRole("button", { name: "Accept" });
    this.startOrderLink = page.getByRole("link", { name: "Start an Order" });
  }

  async open() {
    await this.page.goto("https://dev.smashburger.com/menu/smashburgers/create-your-own");
  }

  async acceptCookies() {
    if (await this.acceptCookiesBtn.isVisible()) {
      await this.acceptCookiesBtn.click();
    }
  }

  async startOrder() {
    await this.startOrderLink.first().click();
  }
}
