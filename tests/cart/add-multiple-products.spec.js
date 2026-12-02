import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Cart management', () => {
  test('Add multiple products and verify the cart badge', async ({ inventoryPage, cartPage, page }) => {
    // Start with an empty cart.
    await inventoryPage.goto();
    await expect(inventoryPage.header.cartBadge).toBeHidden();

    // Add Backpack and Bolt T-Shirt.
    await inventoryPage.addToCart(products.backpack, products.boltTShirt);

    await expect(inventoryPage.header.cartBadge).toHaveText('2');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await expect(page.getByTestId('remove-sauce-labs-bolt-t-shirt')).toBeVisible();

    // Open and verify the cart contents.
    await inventoryPage.header.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.names).toHaveText([products.backpack.name, products.boltTShirt.name]);
    await expect(cartPage.prices).toHaveText(['$29.99', '$15.99']);
    await expect(page.getByTestId('item-quantity')).toHaveText(['1', '1']);
  });
});
