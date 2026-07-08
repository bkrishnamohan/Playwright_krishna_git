import { test, expect } from '@playwright/test';

test('amazon cucumber smoke', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.locator('body').waitFor();
  await expect(page).toHaveURL(/amazon\.in/i);
});
