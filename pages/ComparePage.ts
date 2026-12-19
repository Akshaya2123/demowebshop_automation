
import { Page, Locator } from '@playwright/test';

export class ComparePage {
    page: Page;
    compareProducts: Locator;
    removeButtons: Locator;
    clearListButton: Locator;
    compareHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.compareProducts = page.locator('.product-name');
        this.removeButtons = page.locator('.remove-button');
        this.clearListButton = page.getByRole('link', {
            name: 'Clear list'
        });
        this.compareHeading = page.getByRole('heading', {
            name: 'Compare products'
        });
    }

    async openComparePage() {
        await this.page.goto('/compareproducts');
    }

    async getComparedProductCount() {
        return await this.compareProducts.count();
    }

    async removeProduct() {
        await this.removeButtons.first().click();
    }

    async clearCompareList() {
        await this.clearListButton.click();
    }
}
