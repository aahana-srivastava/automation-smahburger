import { Page } from "@playwright/test";

export class LocationPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async searchByZip(zip: string) {
    await this.page.getByRole("combobox", { name: "Search" }).fill(zip);
    await this.page.getByRole("option", { name: /Denver|Aurora|CO/ }).click();
    await this.page.getByRole("button", { name: "Search" }).click();
    await this.page.getByRole("button", { name: /Start Order/ }).click();
  }
}
