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
    // Screenshot after logging in and adding a product to cart
    await page.screenshot({ path: 'checkout-step-one.png' });
  });

  test('Checkout info page loads', async ({ page }) => {
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();
    // Screenshot of the checkout info page
    await page.screenshot({ path: 'checkout-info-page.png' });
  });

  test('Checkout with empty form shows error', async ({ page }) => {
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    // Screenshot after attempting checkout with empty form
    await page.screenshot({ path: 'checkout-empty-form-error.png' });
  });

  test('Checkout with valid info proceeds', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page).toHaveURL(/checkout-step-two.html/);
    // Screenshot after filling out valid info and proceeding
    await page.screenshot({ path: 'checkout-valid-info.png' });
  });

  test('Overview page displays correct product', async ({ page }) => {
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page.locator('.cart_item')).toHaveCount(1);
    // Screenshot of the overview page with the product
    await page.screenshot({ path: 'checkout-overview-page.png' });
  });

});
