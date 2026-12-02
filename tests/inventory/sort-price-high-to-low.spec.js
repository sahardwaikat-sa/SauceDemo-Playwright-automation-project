import { expect, test } from '../../src/fixtures/index.js';

test.describe('Inventory sorting', () => {
  test('Sort products by price high to low', async ({ inventoryPage }) => {
    // Start from the fresh inventory page.
    await inventoryPage.goto();

    // Select high to low and verify descending prices.
    await inventoryPage.sortBy('hilo');

    await expect(inventoryPage.sortDropdown).toHaveValue('hilo');
    await expect(inventoryPage.prices).toHaveText([
      '$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99',
    ]);
  });
});
