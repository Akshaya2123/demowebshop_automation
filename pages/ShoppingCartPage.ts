
import { Page, Locator } from '@playwright/test';

export class ShoppingCartPage {
    page: Page;
    cartItems: Locator;
    quantityFields: Locator;
    updateCartButton: Locator;
    removeCheckboxes: Locator;
    checkoutButton: Locator;
    continueShoppingButton: Locator;
    cartHeading: Locator;
    emptyCartMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartItems = page.locator('.cart-item-row');
        this.quantityFields = page.locator('.qty-input');
        this.updateCartButton = page.locator('input[name="updatecart"]');
        this.removeCheckboxes = page.locator('input[name="removefromcart"]');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.getByRole('link', {
            name: 'Continue shopping'
        });
        this.cartHeading = page.getByRole('heading', {
            name: 'Shopping cart'
        });
        this.emptyCartMessage = page.locator('.order-summary-content');
    }

    async openCart() {
        await this.page.goto('/cart');
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async updateQuantity(quantity: string) {
        await this.quantityFields.first().fill(quantity);
        await this.updateCartButton.click();
    }

    async removeProduct() {
        await this.removeCheckboxes.first().check();
        await this.updateCartButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}
