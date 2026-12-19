
import { Page, Locator } from '@playwright/test';

export class ComputerPage {

    page: Page;

    // Locators
    processorDropdown: Locator;
    ramDropdown: Locator;
    hddOptions: Locator;
    osOptions: Locator;
    softwareOptions: Locator;
    productPrice: Locator;
    addToCartButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.processorDropdown = page.locator('#product_attribute_1');

        this.ramDropdown = page.locator('#product_attribute_2');

        this.hddOptions = page.locator(
            'input[name="product_attribute_3"]'
        );

        this.osOptions = page.locator(
            'input[name="product_attribute_4"]'
        );

        this.softwareOptions = page.locator(
            'input[name="product_attribute_5"]'
        );

        this.productPrice = page.locator('.product-price');

        this.addToCartButton = page.locator('.add-to-cart-button');
    }

    // Open Build Your Own Computer
    async openComputerPage() {
        await this.page.goto('/build-your-own-computer');
    }

    // Select Processor
    async selectProcessor(processor: string) {
        await this.processorDropdown.selectOption({
            label: processor
        });
    }

    // Select RAM
    async selectRAM(ram: string) {
        await this.ramDropdown.selectOption({
            label: ram
        });
    }

    // Select HDD
    async selectHDD(optionIndex: number) {
        await this.hddOptions.nth(optionIndex).check();
    }

    // Select Operating System
    async selectOperatingSystem(optionIndex: number) {
        await this.osOptions.nth(optionIndex).check();
    }

    // Select Software
    async selectSoftware(optionIndex: number) {
        await this.softwareOptions.nth(optionIndex).check();
    }

    // Get Product Price
    async getProductPrice() {
        return await this.productPrice.innerText();
    }

    // Add Configured Computer to Cart
    async addToCart() {
        await this.addToCartButton.click();
    }

}
