
import { Page, Locator } from '@playwright/test';

export class TestHelpers {

    // Generate a unique email address
    static generateUniqueEmail(): string {
        return `testuser${Date.now()}@gmail.com`;
    }

    // Take a screenshot
    static async takeScreenshot(page: Page, fileName: string) {
        await page.screenshot({
            path: `test-results/${fileName}.png`
        });
    }

    // Wait until an element is visible
    static async waitForElement(locator: Locator) {
        await locator.waitFor({
            state: 'visible'
        });
    }

    // Get the text of an element
    static async getElementText(locator: Locator) {
        return await locator.innerText();
    }

    // Check whether an element is visible
    static async isElementVisible(locator: Locator) {
        return await locator.isVisible();
    }

    // Scroll to an element
    static async scrollToElement(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
    }

}
