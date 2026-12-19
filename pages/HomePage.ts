
import { Page, Locator } from '@playwright/test';

export class HomePage {

    page: Page;

    // Locators
    logo: Locator;
    registerLink: Locator;
    loginLink: Locator;
    shoppingCartLink: Locator;
    wishlistLink: Locator;
    searchBox: Locator;
    searchButton: Locator;
    categoryMenu: Locator;

    constructor(page: Page) {

        this.page = page;

        this.logo = page.locator('.header-logo');

        this.registerLink = page.getByRole('link', { name: 'Register' });

        this.loginLink = page.getByRole('link', { name: 'Log in' });

        this.shoppingCartLink = page.getByRole('link', { name: /Shopping cart/ });

        this.wishlistLink = page.getByRole('link', { name: /Wishlist/ });

        this.searchBox = page.locator('#small-searchterms');

        this.searchButton = page.locator('.search-box-button');

        this.categoryMenu = page.locator('.header-menu');
    }

    // Open homepage
    async openHomePage() {
        await this.page.goto('/');
    }

    // Navigate to Registration
    async clickRegister() {
        await this.registerLink.click();
    }

    // Navigate to Login
    async clickLogin() {
        await this.loginLink.click();
    }

    // Navigate to Shopping Cart
    async clickShoppingCart() {
        await this.shoppingCartLink.click();
    }

    // Navigate to Wishlist
    async clickWishlist() {
        await this.wishlistLink.click();
    }

    // Search for a product
    async searchProduct(productName: string) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }

    // Navigate to a product category
    async selectCategory(categoryName: string) {
        await this.categoryMenu.getByRole('link', {
            name: categoryName,
            exact: true
        }).click();
    }
}
