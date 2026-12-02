import { expect, test } from '../../src/fixtures/index.js';
import { products } from '../../src/data/products.js';

test.describe('Checkout', () => {
  test('Checkout information validation for required fields', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    // Add a product and enter checkout.
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    // Submit empty fields and verify first-name validation.
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');

    // Add first name only and verify last-name validation.
    await checkoutPage.firstNameInput.fill('Jane');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');

    // Add last name and verify postal-code validation.
    await checkoutPage.lastNameInput.fill('Tester');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
