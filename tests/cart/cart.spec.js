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

  test('TC-CART-04 adding multiple products updates the badge count', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart(backpack, bikeLight);

    await expect(inventoryPage.header.cartBadge).toHaveText('2');
  });

  test('TC-CART-05 add button changes to Remove after adding', async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.addToCart(backpack);

    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await expect(page.getByTestId('add-to-cart-sauce-labs-backpack')).toBeHidden();
  });

  test('TC-CART-06 cart persists after page reload', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart(backpack);
    await page.reload();

    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });

  test.describe('Cart page', () => {
    test('TC-CART-07 shows title, labels and action buttons', async ({ page }) => {
      await page.goto('/cart.html');

      await expect(page.getByTestId('title')).toHaveText('Your Cart');
      await expect(page.getByTestId('cart-quantity-label')).toHaveText('QTY');
      await expect(page.getByTestId('cart-desc-label')).toHaveText('Description');
      await expect(page.getByTestId('checkout')).toBeVisible();
      await expect(page.getByTestId('continue-shopping')).toBeVisible();
    });

    test('TC-CART-08 empty cart shows no items and no badge', async ({
      inventoryPage,
      cartPage,
    }) => {
      await inventoryPage.header.openCart();

      await expect(cartPage.names).toHaveCount(0);
      await expect(inventoryPage.header.cartBadge).toBeHidden();
    });

    test('TC-CART-09 added item shows quantity 1', async ({ inventoryPage, page }) => {
      await inventoryPage.addToCart(backpack);
      await inventoryPage.header.openCart();

      await expect(page.getByTestId('item-quantity')).toHaveText('1');
    });

    test('TC-CART-10 removing an item from the cart page updates the list and badge', async ({
      inventoryPage,
      cartPage,
      page,
    }) => {
      await inventoryPage.addToCart(backpack, bikeLight);
      await inventoryPage.header.openCart();
      await page.getByTestId('remove-sauce-labs-backpack').click();

      await expect(cartPage.names).toHaveText([bikeLight.name]);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });

    test('TC-CART-11 clicking an item name opens its details page', async ({
      inventoryPage,
      cartPage,
      page,
    }) => {
      await inventoryPage.addToCart(backpack);
      await inventoryPage.header.openCart();
      await cartPage.names.first().click();

      await expect(page).toHaveURL(/inventory-item\.html/);
    });

    test('TC-CART-12 Continue Shopping returns to inventory and keeps the cart', async ({
      inventoryPage,
      page,
    }) => {
      await inventoryPage.addToCart(backpack);
      await inventoryPage.header.openCart();
      await page.getByTestId('continue-shopping').click();

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });

    test('TC-CART-13 Checkout goes to checkout step one', async ({ inventoryPage, page }) => {
      await inventoryPage.addToCart(backpack);
      await inventoryPage.header.openCart();
      await page.getByTestId('checkout').click();

      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  });

  test.describe('Checkout with empty cart', () => {
    // SauceDemo currently allows checkout with 0 items (known bug).
    // test.fail() marks the failure as expected; remove it once the bug is fixed.
    test.fail('TC-CART-14 checkout is blocked when the cart is empty', async ({
      inventoryPage,
      page,
    }) => {
      await inventoryPage.header.openCart();
      await page.getByTestId('checkout').click();

      await expect(page).toHaveURL(/cart\.html/);
    });

    test.fail('TC-CART-15 an order cannot be completed with an empty cart', async ({
      inventoryPage,
      page,
    }) => {
      await inventoryPage.header.openCart();
      await page.getByTestId('checkout').click();
      await page.getByTestId('firstName').fill('John');
      await page.getByTestId('lastName').fill('Doe');
      await page.getByTestId('postalCode').fill('12345');
      await page.getByTestId('continue').click();
      await page.getByTestId('finish').click();

      // Expected business behavior: order completion should be blocked
  await expect(page).not.toHaveURL(/checkout-complete\.html/);

      //await expect(page.getByTestId('complete-header')).toBeHidden();
    });
  });
});