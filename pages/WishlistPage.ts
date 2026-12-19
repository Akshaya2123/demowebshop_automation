
import { Page, Locator } from '@playwright/test';

export class WishlistPage {
    page: Page;
    wishlistItems: Locator;
    quantityFields: Locator;
    removeCheckboxes: Locator;
    updateWishlistButton: Locator;
    addToCartCheckboxes: Locator;
    addToCartButton: Locator;
    emailWishlistButton: Locator;
    wishlistHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.wishlistItems = page.locator('.cart-item-row');
        this.quantityFields = page.locator('.qty-input');
        this.removeCheckboxes = page.locator('input[name="removefromcart"]');
        this.updateWishlistButton = page.locator('input[name="updatecart"]');
        this.addToCartCheckboxes = page.locator('input[name="addtocart"]');
        this.addToCartButton = page.locator('input[name="addtocartbutton"]');
        this.emailWishlistButton = page.locator('.email-a-friend-wishlist-button');
        this.wishlistHeading = page.getByRole('heading', {
            name: 'Wishlist'
        });
    }

    async openWishlist() {
        await this.page.goto('/wishlist');
    }

    async getWishlistItemCount() {
        return await this.wishlistItems.count();
    }

    async updateQuantity(quantity: string) {
        await this.quantityFields.first().fill(quantity);
        await this.updateWishlistButton.click();
    }

    async removeProduct() {
        await this.removeCheckboxes.first().check();
        await this.updateWishlistButton.click();
    }

    async selectProductToAddToCart() {
        await this.addToCartCheckboxes.first().check();
    }

    async addSelectedProductToCart() {
        await this.addToCartButton.click();
    }

    async emailWishlist() {
        await this.emailWishlistButton.click();
    }
}
