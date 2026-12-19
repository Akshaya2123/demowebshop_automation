
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    page: Page;

    // Locators
    emailField: Locator;
    passwordField: Locator;
    rememberMeCheckbox: Locator;
    loginButton: Locator;
    forgotPasswordLink: Locator;
    loginHeading: Locator;
    errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.emailField = page.locator('#Email');

        this.passwordField = page.locator('#Password');

        this.rememberMeCheckbox = page.locator('#RememberMe');

        this.loginButton = page.locator('.login-button');

        this.forgotPasswordLink = page.getByRole('link', {
            name: 'Forgot password?'
        });

        this.loginHeading = page.getByRole('heading', {
            name: 'Welcome, Please Sign In!'
        });

        this.errorMessage = page.locator('.message-error');
    }

    // Open Login Page
    async openLoginPage() {
        await this.page.goto('/login');
    }

    // Enter Email
    async enterEmail(email: string) {
        await this.emailField.fill(email);
    }

    // Enter Password
    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    // Select Remember Me
    async selectRememberMe() {
        await this.rememberMeCheckbox.check();
    }

    // Click Login
    async clickLogin() {
        await this.loginButton.click();
    }

    // Login using credentials
    async login(email: string, password: string) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }

    // Navigate to Forgot Password
    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
    }

}
