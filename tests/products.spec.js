const { test, expect } = require('@playwright/test');

test.describe('Products Tests - SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);

    // Take screenshot after login
    await page.screenshot({ path: 'login-success.png' });
  });

  test('Products page displays 6 items', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    // Screenshot of the products page
    await page.screenshot({ path: 'products-page.png' });
  });

  test('First product has title and price', async ({ page }) => {
    await expect(page.locator('.inventory_item_name').first()).toBeVisible();
    await expect(page.locator('.inventory_item_price').first()).toBeVisible();
    // Screenshot of the first product
    await page.screenshot({ path: 'first-product.png' });
  });

  test('Add first product to cart', async ({ page }) => {
    await page.locator('.inventory_item').first().locator('button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    // Screenshot after adding the first product to the cart
    await page.screenshot({ path: 'product-added-to-cart.png' });
  });

  test('Add all products to cart', async ({ page }) => {
    const buttons = await page.locator('.inventory_item button').all();
    for (const btn of buttons) {
      await btn.click();
    }
    await expect(page.locator('.shopping_cart_badge')).toHaveText('6');
    // Screenshot after adding all products to the cart
    await page.screenshot({ path: 'all-products-added-to-cart.png' });
  });

  test('Remove product from cart', async ({ page }) => {
    // Add one product first
    const firstButton = page.locator('.inventory_item').first().locator('button');
    await firstButton.click();
    await firstButton.click(); // this toggles between add/remove
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    // Screenshot after removing the product
    await page.screenshot({ path: 'product-removed-from-cart.png' });
  });

  test('Product detail navigation', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/inventory-item.html/);
    // Screenshot of product details page
    await page.screenshot({ path: 'product-detail-page.png' });
  });

  test('Product detail page shows description', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();
    await expect(page.locator('.inventory_details_desc')).toBeVisible();
    // Screenshot of product description
    await page.screenshot({ path: 'product-description.png' });
  });

  test('Back to products from detail', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();
    await page.click('#back-to-products');
    await expect(page).toHaveURL(/inventory.html/);
    // Screenshot after navigating back to products page
    await page.screenshot({ path: 'back-to-products.png' });
  });

  test('Sorting products by price low to high', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'lohi');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const nums = prices.map(p => parseFloat(p.replace('$', '')));
    for (let i = 1; i < nums.length; i++) {
      expect(nums[i]).toBeGreaterThanOrEqual(nums[i - 1]);
    }
    // Screenshot after sorting by low to high
    await page.screenshot({ path: 'sorted-low-to-high.png' });
  });

  test('Sorting products by price high to low', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'hilo');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const nums = prices.map(p => parseFloat(p.replace('$', '')));
    for (let i = 1; i < nums.length; i++) {
      expect(nums[i]).toBeLessThanOrEqual(nums[i - 1]);
    }
    // Screenshot after sorting by high to low
    await page.screenshot({ path: 'sorted-high-to-low.png' });
  });

});
