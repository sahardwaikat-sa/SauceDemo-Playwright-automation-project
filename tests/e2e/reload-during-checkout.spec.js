import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Checkout and purchase', () => {
  test('Reloading during checkout preserves or safely terminates state', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    // Reach checkout step one with a cart item.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.firstNameInput).toBeVisible();

    // Reload and verify that no duplicate or invalid state is introduced.
    await page.reload();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
