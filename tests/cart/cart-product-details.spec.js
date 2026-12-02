import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Cart management', () => {
  test('Cart product details open the correct item', async ({ inventoryPage, cartPage, page }) => {
    // Add a product and open the cart.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();

    // Open the product details by its cart name.
    await cartPage.names.first().click();

    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(products.backpack.name);
  });
});
