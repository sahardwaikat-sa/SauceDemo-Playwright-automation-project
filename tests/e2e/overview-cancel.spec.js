import { expect, test } from '../../src/fixtures/index.js';
import { validCheckoutInfo } from '../../src/data/checkout.js';
import { products } from '../../src/data/products.js';

test.describe('Checkout and purchase', () => {
  test('Checkout overview cancel returns to inventory', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    // Reach the checkout overview with one item.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.submitInformation(validCheckoutInfo);

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Cancel from overview and verify inventory/cart state.
    await page.getByTestId('cancel').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
