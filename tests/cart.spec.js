const { test, expect } = require('@playwright/test');

test.describe('Cart Tests - SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Cart is empty initially', async ({ page }) => {
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('Add product and check cart badge', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('Navigate to cart page', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
  //  await expect(page).toHaveURL(/cart.html/);
  });

  test('Cart shows added product', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('Remove product from cart', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await page.locator('.cart_item button').click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('Continue shopping button navigates back', async ({ page }) => {
    await page.click('.shopping_cart_link');
    await page.click('#continue-shopping');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Cart badge updates after removing product', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await page.locator('.cart_item button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('Checkout button visible on cart', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await expect(page.locator('#checkout')).toBeVisible();
  });

  test('Add multiple products and check cart badge', async ({ page }) => {
    const buttons = page.locator('.inventory_item button');
    await buttons.nth(0).click();
    await buttons.nth(1).click();
    await buttons.nth(2).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
  });

});
