const { test, expect, devices } = require('@playwright/test');

test('SauceDemo on iPhone 11', async ({ page }) => {
  // Use iPhone 11 emulation from Playwright's device descriptors
  const iPhone11 = devices['iPhone 11'];
  
  // Launch the browser with iPhone 11 emulation settings
  const context = await page.context({
    ...iPhone11,
  });

  const mobilePage = await context.newPage();
  
  // Go to the Sauce Demo website
  await mobilePage.goto('https://www.saucedemo.com/');
  
  // Take a screenshot to verify mobile rendering
  await mobilePage.screenshot({ path: 'saucedemo-mobile.png' });
  
  // You can add assertions to validate mobile UI here
  await expect(mobilePage.locator('.login_logo')).toBeVisible();
});
