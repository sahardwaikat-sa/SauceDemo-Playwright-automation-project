import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Checkout', () => {
  test('Cancel from customer information returns to the cart', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    // Reach checkout step one with a cart item.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    // Enter partial information and cancel.
    await checkoutPage.firstNameInput.fill('Jane');
    await page.getByTestId('cancel').click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.names).toHaveText([products.backpack.name]);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
