import type { Page } from '@playwright/test';
import { MenuPage } from '../../pages/MenuPage';
import type { AddToCartStrategy } from './AddToCartStrategy';

/**
 * Strategy: click a drink card in the menu.
 */
export class DirectClickStrategy implements AddToCartStrategy {
  async add(page: Page, productName?: string): Promise<void> {
    if (!productName) {
      throw new Error('DirectClickStrategy requires productName');
    }

    const menuPage = new MenuPage(page);
    await menuPage.clickProduct(productName);
  }
}
