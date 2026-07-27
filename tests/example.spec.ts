import { test, expect } from '@playwright/test';

test('Kiem tra trang chủ Google', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});