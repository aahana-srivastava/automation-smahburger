import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator("div.cart-item, [role='row']");
    this.checkoutBtn = page.getByRole("link", { name: "Proceed to checkout" });
  }

  async open() {
    await this.page.getByRole("link", { name: /Cart/ }).click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }
}
