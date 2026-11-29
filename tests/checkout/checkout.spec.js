import { validCheckoutInfo } from '../../src/data/checkout.js';
import { products } from '../../src/data/products.js';
import { expect, test } from '../../src/fixtures/index.js';
import { parseMoney, sumPrices } from '../../src/utils/money.js';

const { backpack, bikeLight } = products;

test.describe('Checkout', () => {
  // Every test starts on the "your information" step with two items in the cart.
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });

  test('TC-CHK-01 first name is required', async ({ checkoutPage }) => {
    await checkoutPage.submitInformation({
      lastName: validCheckoutInfo.lastName,
      postalCode: validCheckoutInfo.postalCode,
    });

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('TC-CHK-02 overview totals add up', async ({ checkoutPage }) => {
    await checkoutPage.submitInformation(validCheckoutInfo);
    await expect(checkoutPage.summaryItems).toHaveCount(2);

    const subtotal = parseMoney(await checkoutPage.subtotalLabel.innerText());
    const tax = parseMoney(await checkoutPage.taxLabel.innerText());
    const total = parseMoney(await checkoutPage.totalLabel.innerText());

    expect(subtotal).toBe(sumPrices([backpack.price, bikeLight.price]));
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });
});