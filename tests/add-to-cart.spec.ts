import { expect, test } from '@playwright/test';
import { CartPage } from '../src/pages/CartPage';
import { MenuPage } from '../src/pages/MenuPage';
import { CartContext } from '../src/strategies/add-to-cart/CartContext';
import { DirectClickStrategy } from '../src/strategies/add-to-cart/DirectClickStrategy';
import { MultiItemStrategy } from '../src/strategies/add-to-cart/MultiItemStrategy';
import { PromoMochaStrategy } from '../src/strategies/add-to-cart/PromoMochaStrategy';

/**
 * Add-to-cart tests using the Strategy pattern.
 *
 * The test chooses the strategy; CartContext only delegates to it.
 */
test.describe('Add to cart — Strategy', () => {
  let menuPage: MenuPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    menuPage = new MenuPage(page);
    cartPage = new CartPage(page);
    await menuPage.goto();
  });

  test('adds Espresso via DirectClickStrategy', async ({ page }) => {
    const context = new CartContext(new DirectClickStrategy());

    await context.addToCart(page, 'Espresso');

    await expect(menuPage.cartLink).toContainText('1');
    await menuPage.openCart();
    await cartPage.expectItemInCart('Espresso');
  });

  test('adds Mocha via PromoMochaStrategy', async ({ page }) => {
    const context = new CartContext(new PromoMochaStrategy());

    await context.addToCart(page);

    await expect(menuPage.cartLink).toContainText('4');
    await menuPage.openCart();
    await cartPage.expectItemInCart('Mocha');
  });

  test('adds several drinks via MultiItemStrategy', async ({ page }) => {
    const drinks = ['Espresso', 'Cappuccino', 'Americano'];
    const context = new CartContext(new MultiItemStrategy(drinks));

    await context.addToCart(page);

    await expect(menuPage.cartLink).toContainText(String(drinks.length));
    await menuPage.openCart();
    for (const drink of drinks) {
      await cartPage.expectItemInCart(drink);
    }
  });

  test('can switch strategy mid-scenario (setStrategy)', async ({ page }) => {
    const context = new CartContext(new DirectClickStrategy());
    await context.addToCart(page, 'Espresso');

    context.setStrategy(new PromoMochaStrategy());
    await context.addToCart(page);

    // Espresso (1) + 2 more to trigger promo + Mocha = cart (4)
    await expect(menuPage.cartLink).toContainText('4');
    await menuPage.openCart();
    await cartPage.expectItemInCart('Espresso');
    await cartPage.expectItemInCart('Mocha');
  });
});
