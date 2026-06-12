import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly userProfileIcon: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly signoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userProfileIcon = page.locator('.profile-avatar');
    this.searchInput = page.locator('input[placeholder*="Search"]');
    this.searchButton = page.locator('button.search-btn');
    this.signoutButton = page.locator('button#signout-action');
  }

  async assertUserLoggedIn() {
    await expect(this.userProfileIcon).toBeVisible();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async logout() {
    await this.signoutButton.click();
  }
}
