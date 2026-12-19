
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    page: Page;
    billingAddressDropdown: Locator;
    billingContinueButton: Locator;
    shippingAddressDropdown: Locator;
    shippingContinueButton: Locator;
    shippingMethodContinueButton: Locator;
    paymentMethodContinueButton: Locator;
    paymentInfoContinueButton: Locator;
    confirmOrderButton: Locator;
    orderSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.billingAddressDropdown = page.locator('#billing-address-select');
        this.billingContinueButton = page.locator('#billing-buttons-container input');
        this.shippingAddressDropdown = page.locator('#shipping-address-select');
        this.shippingContinueButton = page.locator('#shipping-buttons-container input');
        this.shippingMethodContinueButton = page.locator('#shipping-method-buttons-container input');
        this.paymentMethodContinueButton = page.locator('#payment-method-buttons-container input');
        this.paymentInfoContinueButton = page.locator('#payment-info-buttons-container input');
        this.confirmOrderButton = page.locator('#confirm-order-buttons-container input');
        this.orderSuccessMessage = page.locator('.section.order-completed');
    }

    async openCheckoutPage() {
        await this.page.goto('/onepagecheckout');
    }

    async selectBillingAddress(address: string) {
        await this.billingAddressDropdown.selectOption({ label: address });
    }

    async continueBillingAddress() {
        await this.billingContinueButton.click();
    }

    async selectShippingAddress(address: string) {
        await this.shippingAddressDropdown.selectOption({ label: address });
    }

    async continueShippingAddress() {
        await this.shippingContinueButton.click();
    }

    async continueShippingMethod() {
        await this.shippingMethodContinueButton.click();
    }

    async continuePaymentMethod() {
        await this.paymentMethodContinueButton.click();
    }

    async continuePaymentInformation() {
        await this.paymentInfoContinueButton.click();
    }

    async confirmOrder() {
        await this.confirmOrderButton.click();
    }

    async getOrderSuccessMessage() {
        return await this.orderSuccessMessage.innerText();
    }
}
