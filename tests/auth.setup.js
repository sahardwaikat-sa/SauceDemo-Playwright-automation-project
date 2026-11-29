import { expect, test as setup } from '@playwright/test';
import { users } from '../src/data/users.js';
import { LoginPage } from '../src/pages/LoginPage.js';

setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginAs(users.standard);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: 'playwright/.auth/standard.json' });
});