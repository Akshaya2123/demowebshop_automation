
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Verify Login Page', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

    await expect(loginPage.loginHeading).toBeVisible();

    await expect(loginPage.emailField).toBeVisible();

    await expect(loginPage.passwordField).toBeVisible();

});
