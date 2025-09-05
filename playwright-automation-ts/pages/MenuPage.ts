// pages/MenuPage.ts
import { Page, Locator } from "@playwright/test";

export class MenuPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly denverOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole("combobox", { name: "Search" });
    this.denverOption = page.getByRole("option", { name: "Denver, CO" });
  }

  async searchLocation(zipCode: string) {
    console.log(`Searching location with zip: ${zipCode}`);

    // Fill in location search
    await this.searchBox.fill(zipCode);

    // Wait and click Denver option
    await this.denverOption.waitFor({ state: "visible" });
    await this.denverOption.click();

    // Make sure we pick the correct Search button (the submit one)
    const submitBtn = this.page.locator("button[type='submit']", { hasText: "Search" });
    await submitBtn.waitFor({ state: "visible" });
    await submitBtn.click();

    // Wait for store selection button before clicking
    const storeBtn = this.page.getByRole("button", { name: /Start Order at/ });
    await storeBtn.waitFor({ state: "visible" });
    await storeBtn.click();
  }

  async addMenuItem(category: string, item: string) {
    console.log(`Adding menu item: ${category} -> ${item}`);

    // Click on menu category
    const categoryLink = this.page.getByRole("link", { name: category });
    await categoryLink.waitFor({ state: "visible" });
    await categoryLink.click();

    // Click on item inside that category
    const itemLink = this.page.getByRole("link", { name: item }).first();
    await itemLink.waitFor({ state: "visible" });
    await itemLink.click();

    // Wait for "Add to Cart" button and click
    const addBtn = this.page.getByRole("button", { name: /Add to Cart - \$/ });
    await addBtn.waitFor({ state: "visible" });
    await addBtn.click();
  }
}
