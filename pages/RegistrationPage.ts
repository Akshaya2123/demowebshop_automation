
import { Page, Locator } from '@playwright/test';

export class RegistrationPage {

    page: Page;

    // Locators
    maleRadio: Locator;
    femaleRadio: Locator;
    firstNameField: Locator;
    lastNameField: Locator;
    emailField: Locator;
    passwordField: Locator;
    confirmPasswordField: Locator;
    registerButton: Locator;
    successMessage: Locator;
    errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.maleRadio = page.locator('#gender-male');

        this.femaleRadio = page.locator('#gender-female');

        this.firstNameField = page.locator('#FirstName');

        this.lastNameField = page.locator('#LastName');

        this.emailField = page.locator('#Email');

        this.passwordField = page.locator('#Password');

        this.confirmPasswordField = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');

        this.successMessage = page.locator('.result');

        this.errorMessage = page.locator('.field-validation-error');
    }

    // Open Registration Page
    async openRegistrationPage() {
        await this.page.goto('/register');
    }

    // Select Gender
    async selectMale() {
        await this.maleRadio.check();
    }

    async selectFemale() {
        await this.femaleRadio.check();
    }

    // Enter First Name
    async enterFirstName(firstName: string) {
        await this.firstNameField.fill(firstName);
    }

    // Enter Last Name
    async enterLastName(lastName: string) {
        await this.lastNameField.fill(lastName);
    }

    // Enter Email
    async enterEmail(email: string) {
        await this.emailField.fill(email);
    }

    // Enter Password
    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    // Enter Confirm Password
    async enterConfirmPassword(password: string) {
        await this.confirmPasswordField.fill(password);
    }

    // Click Register
    async clickRegister() {
        await this.registerButton.click();
    }

    // Complete Registration
    async register(
        gender: string,
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {

        if (gender.toLowerCase() === 'male') {
            await this.selectMale();
        } else if (gender.toLowerCase() === 'female') {
            await this.selectFemale();
        }

        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.enterConfirmPassword(password);

        await this.clickRegister();
    }

}
