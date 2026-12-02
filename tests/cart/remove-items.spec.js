import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Cart management', () => {
  test('Remove one item from inventory and from the cart', async ({ inventoryPage, cartPage, page }) => {
    // Add two products and open the cart.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack, products.bikeLight);
    await inventoryPage.header.openCart();

    await expect(cartPage.names).toHaveText([products.backpack.name, products.bikeLight.name]);

    // Remove Bike Light from the cart.
    await page.getByTestId('remove-sauce-labs-bike-light').click();

    await expect(cartPage.names).toHaveText([products.backpack.name]);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');

    // Continue shopping, remove Backpack from inventory, and verify an empty cart.
    await page.getByTestId('continue-shopping').click();
    await inventoryPage.removeFromCart(products.backpack);

    await expect(inventoryPage.header.cartBadge).toBeHidden();
    await inventoryPage.header.openCart();
    await expect(cartPage.names).toHaveCount(0);
  });
});
