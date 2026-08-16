import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Page Object for the cart page (/coffee/cart).
 */
export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Same Total button as on the menu: data-test="checkout"
    this.checkoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
  }

  /** Cart line item on the cart page (excludes hidden cart-preview list). */
  itemByName(name: string): Locator {
    return this.page.locator('ul:not(.cart-preview) > .list-item').filter({ hasText: name });
  }

  async expectItemInCart(name: string): Promise<void> {
    await expect(this.itemByName(name)).toBeVisible();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
