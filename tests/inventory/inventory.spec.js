import { allProducts, sortOptions } from '../../src/data/products.js';
import { expect, test } from '../../src/fixtures/index.js';
import { formatPrice } from '../../src/utils/money.js';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test(
    'TC-INV-01 shows all products with names and prices',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.items).toHaveCount(allProducts.length);
      await expect(inventoryPage.names).toHaveText(allProducts.map((p) => p.name));
      await expect(inventoryPage.prices).toHaveText(allProducts.map((p) => formatPrice(p.price)));
    },
  );

  test('TC-INV-02 sorts by price low to high', async ({ inventoryPage }) => {
    const expected = allProducts
      .map((p) => p.price)
      .sort((a, b) => a - b)
      .map(formatPrice);

    await inventoryPage.sortBy(sortOptions.priceAsc);

    await expect(inventoryPage.prices).toHaveText(expected);
  });

  test('TC-INV-03 sorts by name Z to A', async ({ inventoryPage }) => {
    const expected = allProducts
      .map((p) => p.name)
      .sort()
      .reverse();

    await inventoryPage.sortBy(sortOptions.nameDesc);

    await expect(inventoryPage.names).toHaveText(expected);
  });
});