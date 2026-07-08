import { test, expect } from '@playwright/test';

test.setTimeout(120_000);

test('login into Amazon with provided credentials', async ({ page }) => {
  const email = 'krishna.bmohan@gmail.com';
  const password = '225@Riyanshi';

  await page.goto('https://www.amazon.in/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: /Hello, sign in|Sign in/i }).first().click();

  const emailInput = page.locator('#ap_email_login, input[name="email"], input[type="email"]').first();
  await emailInput.waitFor({ state: 'visible', timeout: 30_000 });
  await emailInput.fill(email);

  const continueButton = page.locator('#continue, input#continue, button:has-text("Continue")').first();
  await continueButton.waitFor({ state: 'visible', timeout: 30_000 });
  await continueButton.click();

  const passwordInput = page.locator('#ap_password, input[name="password"], input[type="password"]').first();
  await passwordInput.waitFor({ state: 'visible', timeout: 30_000 });
  await passwordInput.fill(password);

  const signInButton = page.locator('#signInSubmit, button:has-text("Sign in"), #auth-signin-button').first();
  await signInButton.waitFor({ state: 'visible', timeout: 30_000 });
  await signInButton.click();

  await expect(page).toHaveURL(/amazon\.in/i, { timeout: 60_000 });
});
