import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Complete checkout flow', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);

    await page.locator(
        '#add-to-cart-sauce-labs-backpack'
    ).click();

    await page.locator('.shopping_cart_link').click();

    await expect(
        page.locator('.inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Test');
    await page.locator('#last-name').fill('User');
    await page.locator('#postal-code').fill('560001');

    await page.locator('#continue').click();
    await page.locator('#finish').click();

    await expect(
        page.locator('.complete-header')
    ).toHaveText('Thank you for your order!');
});