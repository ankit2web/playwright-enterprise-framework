import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly orderConfirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item');
    this.checkoutButton = page.locator('button#checkout-proc');
    this.orderConfirmationMessage = page.locator('.order-success-banner');
  }

  async assertProductInCart(productName: string) {
    await expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async assertOrderSuccessful() {
    await expect(this.orderConfirmationMessage).toBeVisible();
  }
}
