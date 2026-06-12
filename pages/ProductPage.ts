import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly productCardList: Locator;
  readonly addToCartButton: Locator;
  readonly viewCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCardList = page.locator('.product-card');
    this.addToCartButton = page.locator('button:has-text("Add to Cart")');
    this.viewCartButton = page.locator('button.cart-trigger');
  }

  async selectProductByName(productName: string) {
    const card = this.productCardList.filter({ hasText: productName });
    await card.click();
  }

  async addCurrentProductToCart() {
    await this.addToCartButton.click();
  }

  async navigateToCart() {
    await this.viewCartButton.click();
  }
}
