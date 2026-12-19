
import { Page, Locator } from '@playwright/test';

export class SearchPage {

    page: Page;

    // Locators
    searchBox: Locator;
    searchButton: Locator;
    searchHeading: Locator;
    advancedSearchCheckbox: Locator;
    categoryDropdown: Locator;
    searchDescriptionsCheckbox: Locator;
    searchResults: Locator;
    noResultsMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.searchBox = page.locator('#small-searchterms');

        this.searchButton = page.locator('.search-box-button');

        this.searchHeading = page.getByRole('heading', {
            name: 'Search'
        });

        this.advancedSearchCheckbox = page.locator('#As');

        this.categoryDropdown = page.locator('#Cid');

        this.searchDescriptionsCheckbox = page.locator('#Isc');

        this.searchResults = page.locator('.product-item');

        this.noResultsMessage = page.locator('.no-result');
    }

    // Open Search Page
    async openSearchPage() {
        await this.page.goto('/search');
    }

    // Enter Product Name
    async enterSearchText(productName: string) {
        await this.searchBox.fill(productName);
    }

    // Click Search
    async clickSearch() {
        await this.searchButton.click();
    }

    // Search Product
    async searchProduct(productName: string) {
        await this.enterSearchText(productName);
        await this.clickSearch();
    }

    // Enable Advanced Search
    async enableAdvancedSearch() {
        await this.advancedSearchCheckbox.check();
    }

    // Select Category
    async selectCategory(category: string) {
        await this.categoryDropdown.selectOption({
            label: category
        });
    }

    // Enable Search in Product Descriptions
    async enableSearchDescriptions() {
        await this.searchDescriptionsCheckbox.check();
    }

    // Perform Advanced Search
    async advancedSearch(
        productName: string,
        category: string
    ) {

        await this.enterSearchText(productName);

        await this.enableAdvancedSearch();

        await this.selectCategory(category);

        await this.clickSearch();
    }

}
