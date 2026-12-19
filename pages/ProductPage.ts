
import { Page, Locator } from '@playwright/test';

export class ProductPage {

    page: Page;

    // Locators
    productItems: Locator;
    productNames: Locator;
    productImages: Locator;
    productPrices: Locator;
    productHeading: Locator;
    productDescription: Locator;
    quantityField: Locator;
    addToCartButton: Locator;
    addToWishlistButton: Locator;
    addToCompareButton: Locator;
    sortingDropdown: Locator;
    pageSizeDropdown: Locator;

    constructor(page: Page) {

        this.page = page;

        this.productItems = page.locator('.product-item');

        this.productNames = page.locator('.product-title a');

        this.productImages = page.locator('.product-item img');

        this.productPrices = page.locator('.prices');

        this.productHeading = page.locator('.product-name h1');

        this.productDescription = page.locator('.full-description');

        this.quantityField = page.locator('.qty-input');

        this.addToCartButton = page.locator('.add-to-cart-button');

        this.addToWishlistButton = page.locator('.add-to-wishlist-button');

        this.addToCompareButton = page.locator('.add-to-compare-list-button');

        this.sortingDropdown = page.locator('#products-orderby');

        this.pageSizeDropdown = page.locator('#products-pagesize');
    }

    // Open Product Category
    async openCategory(categoryUrl: string) {
        await this.page.goto(`/${categoryUrl}`);
    }

    // Get Number of Products
    async getProductCount() {
        return await this.productItems.count();
    }

    // Open Product by Name
    async openProduct(productName: string) {
        await this.productNames.filter({
            hasText: productName
        }).first().click();
    }

    // Verify Product Image Visibility
    async verifyProductImages() {
        return await this.productImages.first().isVisible();
    }

    // Enter Product Quantity
    async enterQuantity(quantity: string) {
        await this.quantityField.fill(quantity);
    }

    // Add Product to Cart
    async addToCart() {
        await this.addToCartButton.click();
    }

    // Add Product to Wishlist
    async addToWishlist() {
        await this.addToWishlistButton.click();
    }

    // Add Product to Compare
    async addToCompare() {
        await this.addToCompareButton.click();
    }

    // Select Product Sorting
    async sortProducts(sortOption: string) {
        await this.sortingDropdown.selectOption({
            label: sortOption
        });
    }

    // Change Products Per Page
    async changePageSize(size: string) {
        await this.pageSizeDropdown.selectOption(size);
    }

}
