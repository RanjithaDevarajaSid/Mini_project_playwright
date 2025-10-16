// Login.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Login Test Suite', () => {
  const url = 'https://www.saucedemo.com/';

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
  });

  test('Valid login', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory/);

    // Take screenshot after successful login
    await page.screenshot({ path: 'valid-login.png' });
  });

  test('Invalid username', async ({ page }) => {
    await page.fill('#user-name', 'wrong_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot when invalid username is used
    await page.screenshot({ path: 'invalid-username.png' });
  });

  test('Invalid password', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'wrong_pass');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot when invalid password is used
    await page.screenshot({ path: 'invalid-password.png' });
  });

  test('Empty username and password', async ({ page }) => {
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot when username and password are empty
    await page.screenshot({ path: 'empty-credentials.png' });
  });

  test('Case-sensitive username', async ({ page }) => {
    await page.fill('#user-name', 'Standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot for case-sensitive username failure
    await page.screenshot({ path: 'case-sensitive-username.png' });
  });

  test('Case-sensitive password', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'Secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot for case-sensitive password failure
    await page.screenshot({ path: 'case-sensitive-password.png' });
  });

  test('Invalid username format', async ({ page }) => {
    await page.fill('#user-name', '@#!user123');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.error-message-container')).toBeVisible();

    // Take screenshot for invalid username format
    await page.screenshot({ path: 'invalid-username-format.png' });
  });
});
