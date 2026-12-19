
import { Page, Locator } from '@playwright/test';

export class AccountPage {

    page: Page;

    // Locators
    customerInfoLink: Locator;
    addressBookLink: Locator;
    ordersLink: Locator;
    customerInfoHeading: Locator;
    firstNameField: Locator;
    lastNameField: Locator;
    emailField: Locator;
    saveButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.customerInfoLink = page.getByRole('link', {
            name: 'Customer info'
        });

        this.addressBookLink = page.getByRole('link', {
            name: 'Addresses'
        });

        this.ordersLink = page.getByRole('link', {
            name: 'Orders'
        });

        this.customerInfoHeading = page.getByRole('heading', {
            name: 'My account - Customer info'
        });

        this.firstNameField = page.locator('#FirstName');

        this.lastNameField = page.locator('#LastName');

        this.emailField = page.locator('#Email');

        this.saveButton = page.locator('input[name="save-info"]');
    }

    // Open Customer Information
    async openCustomerInfo() {
        await this.page.goto('/customer/info');
    }

    // Open Address Book
    async openAddressBook() {
        await this.page.goto('/customer/addresses');
    }

    // Open Order History
    async openOrderHistory() {
        await this.page.goto('/customer/orders');
    }

    // Navigate to Customer Information
    async clickCustomerInfo() {
        await this.customerInfoLink.click();
    }

    // Navigate to Address Book
    async clickAddressBook() {
        await this.addressBookLink.click();
    }

    // Navigate to Orders
    async clickOrders() {
        await this.ordersLink.click();
    }

    // Update Customer First Name
    async updateFirstName(firstName: string) {
        await this.firstNameField.fill(firstName);
    }

    // Update Customer Last Name
    async updateLastName(lastName: string) {
        await this.lastNameField.fill(lastName);
    }

    // Update Customer Email
    async updateEmail(email: string) {
        await this.emailField.fill(email);
    }

    // Save Customer Information
    async saveCustomerInfo() {
        await this.saveButton.click();
    }

}
