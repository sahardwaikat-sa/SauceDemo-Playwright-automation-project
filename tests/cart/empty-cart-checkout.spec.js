import { expect, test } from '../../src/fixtures/index.js';

test.describe('Cart management', () => {
  test.fail('Empty cart checkout behavior', async ({ inventoryPage, cartPage, page }) => {
    // Start with an empty cart and open the cart page.
    await inventoryPage.goto();
    await inventoryPage.header.openCart();

    await expect(cartPage.names).toHaveCount(0);
    await expect(inventoryPage.header.cartBadge).toBeHidden();

    // Document the known defect: checkout should be blocked for an empty cart.
    await page.getByTestId('checkout').click();

    await expect(page).toHaveURL(/cart\.html/);
  });
});
