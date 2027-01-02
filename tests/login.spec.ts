import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Valid login', async ({ page }) => {
    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);
});

test('Invalid password', async ({ page }) => {
    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();
});

test('Empty username', async ({ page }) => {
    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Username is required');
});

test('Locked out user', async ({ page }) => {
    await page.locator('#user-name')
        .fill('locked_out_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('locked out');
});