import { users } from '../../src/data/users.js';
import { expect, test } from '../../src/fixtures/index.js';

// Login tests must start logged out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-LOGIN-01 standard user can log in', { tag: '@smoke' }, async ({ loginPage, inventoryPage, page }) => {
    await loginPage.loginAs(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('TC-LOGIN-02 locked out user sees an error', async ({ loginPage }) => {
    await loginPage.loginAs(users.lockedOut);

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test('TC-LOGIN-03 wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, 'wrong_password');

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service',
    );
  });

  test('TC-LOGIN-04 username is required', async ({ loginPage }) => {
    await loginPage.passwordInput.fill(users.standard.password);
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('TC-LOGIN-05 user can log out', { tag: '@smoke' }, async ({ loginPage, inventoryPage, page }) => {
    await loginPage.loginAs(users.standard);
    await expect(inventoryPage.title).toBeVisible();

    await inventoryPage.header.logout();

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});