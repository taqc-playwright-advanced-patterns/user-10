import type { Page } from '@playwright/test';
import { MenuPage } from '../../pages/MenuPage';
import type { AddToCartStrategy } from './AddToCartStrategy';

/**
 * Strategy: add Mocha via the "lucky day" promo.
 *
 * The promo appears after every 3rd add to the cart
 * (count > 0 && count % 3 === 0). Text:
 * "It's your lucky day! Get an extra cup of Mocha for $4."
 * Confirm button: "Yes, of course!"
 */
export class PromoMochaStrategy implements AddToCartStrategy {
  async add(page: Page, _productName?: string): Promise<void> {
    const menuPage = new MenuPage(page);
    const drinkToClick = 'Espresso';

    // Add drinks until the promo appears, then accept Mocha.
    // Do not keep clicking after the promo is visible — another click dismisses it.
    while (!(await menuPage.promoBanner.isVisible())) {
      await menuPage.clickProduct(drinkToClick);
    }

    await menuPage.acceptPromo();
  }
}
