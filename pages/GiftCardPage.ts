
import { Page, Locator } from '@playwright/test';

export class GiftCardPage {

    page: Page;

    // Locators
    recipientNameField: Locator;
    recipientEmailField: Locator;
    senderNameField: Locator;
    senderEmailField: Locator;
    messageField: Locator;
    quantityField: Locator;
    addToCartButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.recipientNameField = page.locator(
            'input[id*="RecipientName"]'
        );

        this.recipientEmailField = page.locator(
            'input[id*="RecipientEmail"]'
        );

        this.senderNameField = page.locator(
            'input[id*="SenderName"]'
        );

        this.senderEmailField = page.locator(
            'input[id*="SenderEmail"]'
        );

        this.messageField = page.locator(
            'textarea[id*="Message"]'
        );

        this.quantityField = page.locator('.qty-input');

        this.addToCartButton = page.locator('.add-to-cart-button');
    }

    // Open Gift Card Page
    async openGiftCardPage(giftCardUrl: string) {
        await this.page.goto(`/${giftCardUrl}`);
    }

    // Enter Recipient Name
    async enterRecipientName(name: string) {
        await this.recipientNameField.fill(name);
    }

    // Enter Recipient Email
    async enterRecipientEmail(email: string) {
        await this.recipientEmailField.fill(email);
    }

    // Enter Sender Name
    async enterSenderName(name: string) {
        await this.senderNameField.fill(name);
    }

    // Enter Sender Email
    async enterSenderEmail(email: string) {
        await this.senderEmailField.fill(email);
    }

    // Enter Gift Card Message
    async enterMessage(message: string) {
        await this.messageField.fill(message);
    }

    // Enter Quantity
    async enterQuantity(quantity: string) {
        await this.quantityField.fill(quantity);
    }

    // Add Gift Card to Cart
    async addToCart() {
        await this.addToCartButton.click();
    }

}
