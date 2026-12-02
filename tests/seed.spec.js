import { test, expect } from '@playwright/test';

test('seed', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/inventory\.html/);
});
