import { expect, test } from '../../src/fixtures/index.js';

test.describe('Inventory sorting', () => {
  test('Sort products by price low to high', async ({ inventoryPage }) => {
    // Start from the fresh inventory page.
    await inventoryPage.goto();

    // Select low to high and verify ascending prices.
    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.sortDropdown).toHaveValue('lohi');
    await expect(inventoryPage.prices).toHaveText([
      '$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99',
    ]);
  });
});
