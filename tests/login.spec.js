// Login.spec.js
const { test, expect }=require('@playwright/test');

test.describe('Login Test Suite', ( ) => {
  const url='https://www.saucedemo.com/';

  test.beforeEach(async({ page })=> {
    await page.goto(url);

  });
test('Valid login', async({page})=> {
  await page.fill('#user-name','standard_user');
  await page.fill('#password','secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory/);
});

test('Invalid username', async({page})=> {
  await page.fill('#user-name','wrong_user');
  await page.fill('#password','secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toBeVisible();
});

test('Invalid password', async({page})=> {
  await page.fill('#user-name','standard_user');
  await page.fill('#password','wrong_pass');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toBeVisible();
});

test('Empty username and password',async({page})=>{
  await page.click('#login-button');
   await expect(page.locator('.error-message-container')).toBeVisible();
});

test('Case-sensitive username', async({page})=> {
  await page.fill('#user-name','Standard_user');
  await page.fill('#password','secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toBeVisible();
});

test('Case-sensitive password', async({page})=> {
  await page.fill('#user-name','standard_user');
  await page.fill('#password','Secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toBeVisible();
});

test('Invalid username format', async({page})=> {
  await page.fill('#user-name','@#!user123');
  await page.fill('#password','secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('.error-message-container')).toBeVisible();
});

});
