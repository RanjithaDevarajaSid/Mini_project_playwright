const { test, expect } = require('@playwright/test');

test.describe('Checkout Tests - SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    // Login and add product to cart
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await page.click('#checkout');
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  test('Checkout info page loads', async ({ page }) => {
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();
  });

  test('Checkout with empty form shows error', async ({ page }) => {
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('Checkout with valid info proceeds', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page).toHaveURL(/checkout-step-two.html/);
  });

  test('Overview page displays correct product', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('Finish checkout completes order', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');
  });

  test('Cancel button on overview goes back to cart', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await page.click('#cancel');
    await expect(page).toHaveURL(/cart.html/);
  });

});
