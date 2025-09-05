import { Page, Locator } from "@playwright/test";

export class OrderSummaryPage {
  readonly page: Page;
  readonly orderItems: Locator;
  readonly placeOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderItems = page.locator("div.order-item, [data-test='order-item']");
    this.placeOrderBtn = page.getByRole("button", { name: /Place Order/ });
  }

  async verifyItems(expectedItems: string[]) {
    const texts = await this.orderItems.allTextContents();
    for (const item of expectedItems) {
      if (!texts.some((t) => t.includes(item))) {
        throw new Error(`Item not found in order summary: ${item}`);
      }
    }
  }

  async placeOrder() {
    await this.placeOrderBtn.click();
  }
}
