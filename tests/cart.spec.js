const { test, expect } = require('@playwright/test');

test.describe('Cart Tests - SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
    // Take screenshot after successful login
    await page.screenshot({ path: 'login-success.png' });
  });

  test('Cart is empty initially', async ({ page }) => {
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    // Take screenshot of the empty cart state
    await page.screenshot({ path: 'empty-cart.png' });
  });

  test('Add product and check cart badge', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    // Take screenshot after adding a product to the cart
    await page.screenshot({ path: 'product-added-to-cart.png' });
  });

  test('Navigate to cart page', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    // Take screenshot on the cart page
    await page.screenshot({ path: 'cart-page.png' });
  });

  test('Cart shows added product', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await expect(page.locator('.cart_item')).toHaveCount(1);
    // Take screenshot of the cart with the added product
    await page.screenshot({ path: 'cart-with-product.png' });
  });

  test('Remove product from cart', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await page.locator('.cart_item button').click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
    // Take screenshot after removing the product from the cart
    await page.screenshot({ path: 'product-removed-from-cart.png' });
  });

  test('Continue shopping button navigates back', async ({ page }) => {
    await page.click('.shopping_cart_link');
    await page.click('#continue-shopping');
    await expect(page).toHaveURL(/inventory.html/);
    // Take screenshot after navigating back to the products page
    await page.screenshot({ path: 'back-to-products.png' });
  });

  test('Cart badge updates after removing product', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await page.locator('.cart_item button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    // Take screenshot after the cart badge is updated
    await page.screenshot({ path: 'cart-badge-updated.png' });
  });

  test('Checkout button visible on cart', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await page.click('.shopping_cart_link');
    await expect(page.locator('#checkout')).toBeVisible();
    // Take screenshot of the checkout button visibility
    await page.screenshot({ path: 'checkout-button-visible.png' });
  });

  test('Add multiple products and check cart badge', async ({ page }) => {
    const buttons = page.locator('.inventory_item button');
    await buttons.nth(0).click();
    await buttons.nth(1).click();
    await buttons.nth(2).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
    // Take screenshot after adding multiple products to the cart
    await page.screenshot({ path: 'multiple-products-in-cart.png' });
  });

});
