import { expect, test } from '../../src/fixtures/index.js';

const expectedNames = [
  'Test.allTheThings() T-Shirt (Red)',
  'Sauce Labs Onesie',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Bike Light',
  'Sauce Labs Backpack',
];

test.describe('Inventory sorting', () => {
  test('Sort products by name Z to A', async ({ inventoryPage }) => {
    // Start from the fresh inventory page.
    await inventoryPage.goto();

    // Select Z to A and verify descending name order.
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.sortDropdown).toHaveValue('za');
    await expect(inventoryPage.names).toHaveText(expectedNames);
  });
});
