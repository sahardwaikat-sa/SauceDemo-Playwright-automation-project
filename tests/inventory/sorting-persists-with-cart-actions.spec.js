import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Inventory sorting', () => {
  test('Sorting persists across sort changes and item additions', async ({ inventoryPage, page }) => {
    // Start from inventory and select Z to A.
    await inventoryPage.goto();
    await inventoryPage.sortBy('za');

    // Add the Backpack and verify the cart and sort state.
    await inventoryPage.addToCart(products.backpack);

    await expect(inventoryPage.sortDropdown).toHaveValue('za');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();

    // Change sort mode and verify cart state remains intact.
    await inventoryPage.sortBy('hilo');

    await expect(inventoryPage.sortDropdown).toHaveValue('hilo');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });
});
