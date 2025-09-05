import { Page, Locator } from "@playwright/test";

export class OrderDetailsPage {
  readonly page: Page;
  readonly orderSummary: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderSummary = page.locator(".order-summary").describe("Order summary section");
  }

  async verifyOrderContains(item: string) {
    await this.page.getByText(item, { exact: true }).waitFor();
  }
}
