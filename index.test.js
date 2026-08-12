// demo tests

import { test, expect } from '@playwright/test';

test('handles context menu popup', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.getByRole('link', { name: 'Context Menu' }).click();

    page.once('dialog', async dialog => {
        expect(dialog.message()).toContain('selected');

        await dialog.accept();
    });

    await page.click('#hot-spot', { button: 'right'});
});

test('hovers over image and checks text', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.getByRole('link', { name: 'Hovers' }).click();

    const firstFigure = page.locator('.figure').first();
    const avatarImg = firstFigure.locator('img');
    const user1Text = firstFigure.locator('h5');

    await expect(user1Text).not.toBeVisible();

    await avatarImg.hover();

    await expect(user1Text).toBeVisible();
});

test('form authentication login', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.getByRole('link', { name: 'Form Authentication'}).click();

    await page.getByLabel('username').fill('tomsmith');

    await page.getByLabel('password').fill('SuperSecretPassword!');

    await page.getByRole('button', {name: ' Login'}).click();

    await expect(page.locator('h4')).toContainText('Welcome to the Secure Area.');
});

test('successful login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');

    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('login unsuccessful', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('wrong_user');

    await page.locator('[data-test="password"]').fill('wrong_pass');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
});

test('wrong username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('wrong_user');

    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
});

test('wrong password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');

    await page.locator('[data-test="password"]').fill('wrong_password');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
});

test('empty username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('required');
});

test('empty password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('required');
});

test('add every item to cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');

    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="login-button"]').click();

    while (await page.getByRole('button', { name: 'Add to cart'}).count() > 0) {
        await page.getByRole('button', { name: 'Add to cart'}).first().click();
    }

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('6');
});