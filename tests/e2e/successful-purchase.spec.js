import { expect, test } from '../../src/fixtures/index.js';
import { validCheckoutInfo } from '../../src/data/checkout.js';
import { products } from '../../src/data/products.js';
import { parseMoney } from '../../src/utils/money.js';

test.describe('Checkout and purchase', () => {
  test('Successful end-to-end purchase', { tag: ['@smoke', '@e2e'] }, async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    // Start with an empty cart and add two products.
    await inventoryPage.goto();
    await expect(inventoryPage.header.cartBadge).toBeHidden();
    await inventoryPage.addToCart(products.backpack, products.boltTShirt);

    await expect(inventoryPage.header.cartBadge).toHaveText('2');

    // Review the cart and start checkout.
    await inventoryPage.header.openCart();
    await expect(cartPage.names).toHaveText([products.backpack.name, products.boltTShirt.name]);
    await expect(cartPage.prices).toHaveText(['$29.99', '$15.99']);
    await cartPage.checkout();

    // Submit valid checkout information.
    await checkoutPage.submitInformation(validCheckoutInfo);

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.summaryItems).toHaveCount(2);

    // Verify overview totals.
    const subtotal = parseMoney(await checkoutPage.subtotalLabel.innerText());
    const tax = parseMoney(await checkoutPage.taxLabel.innerText());
    const total = parseMoney(await checkoutPage.totalLabel.innerText());

    expect(subtotal).toBe(45.98);
    expect(tax).toBe(3.68);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    // Finish the purchase and verify completion.
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.header.cartBadge).toBeHidden();

    await page.getByTestId('back-to-products').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
