import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Cart management', () => {
  test('Continue Shopping preserves cart state', async ({ inventoryPage, page }) => {
    // Add Backpack and open the cart.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();

    // Continue shopping and verify preserved state.
    await page.getByTestId('continue-shopping').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });
});
