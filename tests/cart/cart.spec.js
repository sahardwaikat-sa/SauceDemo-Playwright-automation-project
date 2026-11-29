import { products } from '../../src/data/products.js';
import { expect, test } from '../../src/fixtures/index.js';
import { formatPrice } from '../../src/utils/money.js';

const { backpack, bikeLight } = products;

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test(
    'TC-CART-01 adding a product updates the cart badge',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await inventoryPage.addToCart(backpack);

      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    },
  );

  test('TC-CART-02 removing a product clears the badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(backpack);
    await inventoryPage.removeFromCart(backpack);

    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });

  test(
    'TC-CART-03 cart lists added products with correct prices',
    async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(backpack, bikeLight);
      await inventoryPage.header.openCart();

      await expect(cartPage.names).toHaveText([backpack.name, bikeLight.name]);
      await expect(cartPage.prices).toHaveText([
        formatPrice(backpack.price),
        formatPrice(bikeLight.price),
      ]);
    },
  );
});