import type { Page } from '@playwright/test';
import { MenuPage } from '../../pages/MenuPage';
import type { AddToCartStrategy } from './AddToCartStrategy';

/**
 * Strategy: add several drinks in a row.
 */
export class MultiItemStrategy implements AddToCartStrategy {
  constructor(private readonly productNames: string[]) {}

  async add(page: Page, _productName?: string): Promise<void> {
    const menuPage = new MenuPage(page);

    for (const name of this.productNames) {
      await menuPage.clickProduct(name);
    }
  }
}
