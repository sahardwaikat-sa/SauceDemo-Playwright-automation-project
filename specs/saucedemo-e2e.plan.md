# SauceDemo Product Sorting, Cart, and Checkout E2E Test Plan

## Application Overview

End-to-end test plan for the SauceDemo inventory sorting, cart management, checkout validation, and successful purchase flows. Assumes a fresh state and a standard authenticated user, with scenarios independent and executable in any order.

## Test Scenarios

### 1. Inventory sorting

**Seed:** `tests/seed.spec.js`

#### 1.1. Sort products by name A to Z

**File:** `tests/inventory/saucedemo-sorting.spec.js`

**Steps:**
  1. Start from the fresh authenticated inventory page at /inventory.html.
    - expect: The page title is Swag Labs.
    - expect: The Products heading is visible.
    - expect: The sort control is set to Name (A to Z).
    - expect: Six products are displayed.
  2. Read the inventory-item-name values.
    - expect: The first product is Sauce Labs Backpack and the last is Test.allTheThings() T-Shirt (Red).
  3. Select az in the sort products dropdown.
    - expect: The dropdown remains set to Name (A to Z).
    - expect: The six product names remain in ascending lexicographical order.

#### 1.2. Sort products by name Z to A

**File:** `tests/inventory/saucedemo-sorting.spec.js`

**Steps:**
  1. Start from the fresh authenticated inventory page.
    - expect: Six products are visible.
  2. Select za in the product-sort-container dropdown.
    - expect: The dropdown label changes to Name (Z to A).
    - expect: Test.allTheThings() T-Shirt (Red) is first.
    - expect: The remaining product names are in descending lexicographical order.
    - expect: Sauce Labs Backpack is last.

#### 1.3. Sort products by price low to high

**File:** `tests/inventory/saucedemo-sorting.spec.js`

**Steps:**
  1. Start from the fresh authenticated inventory page.
    - expect: Six products are visible.
  2. Select lohi in the product-sort-container dropdown.
    - expect: The dropdown label changes to Price (low to high).
    - expect: Prices are in ascending order: $7.99, $9.99, $15.99, $15.99, $29.99, $49.99.
    - expect: The two $15.99 items are the Bolt T-Shirt and red T-Shirt.

#### 1.4. Sort products by price high to low

**File:** `tests/inventory/saucedemo-sorting.spec.js`

**Steps:**
  1. Start from the fresh authenticated inventory page.
    - expect: Six products are visible.
  2. Select hilo in the product-sort-container dropdown.
    - expect: The dropdown label changes to Price (high to low).
    - expect: Prices are in descending order: $49.99, $29.99, $15.99, $15.99, $9.99, $7.99.
    - expect: No product is lost or duplicated.

#### 1.5. Sorting persists across sort changes and item additions

**File:** `tests/inventory/saucedemo-sorting.spec.js`

**Steps:**
  1. Select Name (Z to A), then add Sauce Labs Backpack.
    - expect: The cart badge becomes 1.
    - expect: The Backpack button changes from Add to cart to Remove.
    - expect: The selected sort mode remains Name (Z to A).
  2. Switch the sort mode to Price (high to low).
    - expect: Product order updates by price.
    - expect: The cart badge remains 1.
    - expect: The Backpack remains in the cart and its inventory button remains Remove.

### 2. Cart management

**Seed:** `tests/seed.spec.js`

#### 2.1. Add multiple products and verify the cart badge

**File:** `tests/cart/saucedemo-cart.spec.js`

**Steps:**
  1. Start with an empty cart on /inventory.html.
    - expect: The cart button has no numeric badge.
    - expect: No selected product has a Remove button.
  2. Add Sauce Labs Backpack and Sauce Labs Bolt T-Shirt.
    - expect: The cart badge becomes 1 and then 2.
    - expect: Both corresponding buttons change to Remove.
    - expect: A duplicate item is not created.
  3. Open the cart.
    - expect: The URL is /cart.html.
    - expect: Exactly two quantity-1 rows are shown.
    - expect: Backpack $29.99 and Bolt T-Shirt $15.99 are both listed.
    - expect: The cart badge is 2.

#### 2.2. Remove one item from inventory and from the cart

**File:** `tests/cart/saucedemo-cart.spec.js`

**Steps:**
  1. Add Backpack and Bike Light, then open the cart.
    - expect: Both products are listed with quantity 1.
  2. Remove Sauce Labs Bike Light.
    - expect: Only Backpack remains.
    - expect: The cart badge changes to 1.
    - expect: Bike Light has an Add to cart state on return to inventory.
  3. From inventory, remove Backpack.
    - expect: The cart badge disappears.
    - expect: Reopening the cart shows no items.
    - expect: Backpack has an Add to cart state.

#### 2.3. Continue Shopping preserves cart state

**File:** `tests/cart/saucedemo-cart.spec.js`

**Steps:**
  1. Add Backpack and open the cart.
    - expect: Backpack is listed and the cart badge is 1.
  2. Click Continue Shopping.
    - expect: The URL is /inventory.html.
    - expect: The cart badge remains 1.
    - expect: Backpack is represented by a Remove button.

#### 2.4. Cart product details open the correct item

**File:** `tests/cart/saucedemo-cart.spec.js`

**Steps:**
  1. Add one product, open the cart, and click its product name.
    - expect: A product-detail route opens.
    - expect: The correct product name and description are shown.
    - expect: Cart controls remain usable.

#### 2.5. Empty cart checkout behavior

**File:** `tests/cart/saucedemo-cart.spec.js`

**Steps:**
  1. Start with an empty cart and open /cart.html.
    - expect: No inventory rows are displayed.
    - expect: Cart badge is absent.
    - expect: Continue Shopping is visible.
    - expect: Checkout is visible in the current application.
  2. Click Checkout.
    - expect: Record the known current behavior: checkout-step-one.html is allowed instead of blocked.
    - expect: For corrected behavior, the app should remain on /cart.html and show an actionable empty-cart message.
  3. Do not complete an order from the empty cart.
    - expect: No item totals or completed purchase should be created.
    - expect: The scenario should be marked fail/known-bug if the defect is the expected result under test.

### 3. Checkout and purchase

**Seed:** `tests/seed.spec.js`

#### 3.1. Checkout information validation for required fields

**File:** `tests/checkout/saucedemo-checkout.spec.js`

**Steps:**
  1. Add one or more products, open the cart, and click Checkout.
    - expect: The URL is /checkout-step-one.html.
    - expect: First Name, Last Name, and Zip/Postal Code fields are visible.
    - expect: Continue and Cancel controls are visible.
  2. Leave all fields empty and click Continue.
    - expect: The form remains on checkout-step-one.html.
    - expect: An alert says First Name is required.
    - expect: No overview page opens.
  3. Enter a first name, leave the last name and postal code empty, and click Continue.
    - expect: The alert says Last Name is required.
    - expect: The entered first name is preserved.
  4. Enter first and last names, leave postal code empty, and click Continue.
    - expect: The alert says Postal Code is required.
    - expect: Previously entered values are preserved.

#### 3.2. Cancel from customer information returns to the cart

**File:** `tests/checkout/saucedemo-checkout.spec.js`

**Steps:**
  1. Start checkout with at least one item.
    - expect: Checkout: Your Information is displayed.
  2. Optionally enter partial information, then click Cancel.
    - expect: The URL is /cart.html.
    - expect: All cart items and quantities remain unchanged.
    - expect: The cart badge remains unchanged.

#### 3.3. Successful end-to-end purchase

**File:** `tests/e2e/saucedemo-purchase.spec.js`

**Steps:**
  1. Start on the fresh inventory page.
    - expect: The cart is empty.
    - expect: Six products are available.
    - expect: Name (A to Z) is the default sort.
  2. Add Sauce Labs Backpack and Sauce Labs Bolt T-Shirt.
    - expect: The cart badge becomes 2.
    - expect: Both inventory buttons switch to Remove.
  3. Open the cart and review the items.
    - expect: Only the Backpack and Bolt T-Shirt are listed.
    - expect: Each quantity is 1.
    - expect: Prices are $29.99 and $15.99.
  4. Click Checkout.
    - expect: The URL is /checkout-step-one.html.
    - expect: The three customer information fields are present.
  5. Enter Jane as first name, Tester as last name, and 12345 as postal code, then click Continue.
    - expect: The URL is /checkout-step-two.html.
    - expect: The overview contains exactly the two selected products.
    - expect: Payment Information shows SauceCard #31337.
    - expect: Shipping Information shows Free Pony Express Delivery!
  6. Verify and finish the overview.
    - expect: Item total is $45.98.
    - expect: Tax is $3.68.
    - expect: Total is $49.66.
    - expect: The Finish button completes the purchase.
  7. Confirm completion and use Back Home.
    - expect: The URL is /checkout-complete.html.
    - expect: The cart is empty.
    - expect: Thank you for your order! is displayed.
    - expect: Back Home returns to /inventory.html with no badge and Add to cart controls available.

#### 3.4. Checkout overview cancel returns to inventory

**File:** `tests/e2e/saucedemo-purchase.spec.js`

**Steps:**
  1. Start with valid cart items and reach /checkout-step-two.html.
    - expect: The overview and totals are displayed.
  2. Click Cancel.
    - expect: The URL is /inventory.html.
    - expect: The cart retains its original items.
    - expect: The cart badge remains unchanged.

#### 3.5. Reloading during checkout preserves or safely terminates state

**File:** `tests/e2e/saucedemo-purchase.spec.js`

**Steps:**
  1. Reach checkout-step-one.html with items in the cart.
    - expect: Customer fields are available and cart badge reflects selected item count.
  2. Reload the page.
    - expect: The application remains on checkout-step-one.html or returns safely to a valid cart/checkout state.
    - expect: No duplicate cart items or altered item quantities are introduced.
    - expect: Submitting again does not create more than one order.
  3. Verify browser Back behavior separately.
    - expect: No negative quantity, duplicate purchase, or broken page is introduced.
