import { validCheckoutInfo } from '../../src/data/checkout.js';
import { products } from '../../src/data/products.js';
import { expect, test } from '../../src/fixtures/index.js';

test('TC-E2E-01 a user can buy products end to end', { tag: ['@smoke', '@e2e'] }, async ({
  inventoryPage, cartPage, checkoutPage, page,
}) => {
  const { backpack, boltTShirt } = products;

  await test.step('Add products', async () => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(backpack, boltTShirt);
    await expect(inventoryPage.header.cartBadge).toHaveText('2');
  });

  await test.step('Review the cart', async () => {
    await inventoryPage.header.openCart();
    await expect(cartPage.names).toHaveText([backpack.name, boltTShirt.name]);
    await cartPage.checkout();
  });

  await test.step('Place the order', async () => {
    await checkoutPage.submitInformation(validCheckoutInfo);
    await checkoutPage.finish();
  });

  await test.step('See the confirmation', async () => {
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });
});