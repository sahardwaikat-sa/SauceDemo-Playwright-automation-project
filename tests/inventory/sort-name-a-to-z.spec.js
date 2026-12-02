import { expect, test } from '../../src/fixtures/index.js';

const expectedNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

test.describe('Inventory sorting', () => {
  test('Sort products by name A to Z', async ({ inventoryPage, page }) => {
    // Start from the fresh authenticated inventory page.
    await inventoryPage.goto();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');

    // Select A to Z and verify the product order.
    await inventoryPage.sortBy('az');

    await expect(inventoryPage.sortDropdown).toHaveValue('az');
    await expect(inventoryPage.names).toHaveText(expectedNames);
  });
});
