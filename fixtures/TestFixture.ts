
import { test as base } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { AccountPage } from '../pages/AccountPage';
import { SearchPage } from '../pages/SearchPage';
import { ProductPage } from '../pages/ProductPage';
import { ComputerPage } from '../pages/ComputerPage';
import { GiftCardPage } from '../pages/GiftCardPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';
import { WishlistPage } from '../pages/WishlistPage';
import { ComparePage } from '../pages/ComparePage';
import { CheckoutPage } from '../pages/CheckoutPage';

type PageObjects = {
    homePage: HomePage;
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
    accountPage: AccountPage;
    searchPage: SearchPage;
    productPage: ProductPage;
    computerPage: ComputerPage;
    giftCardPage: GiftCardPage;
    shoppingCartPage: ShoppingCartPage;
    wishlistPage: WishlistPage;
    comparePage: ComparePage;
    checkoutPage: CheckoutPage;
};

export const test = base.extend<PageObjects>({

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    registrationPage: async ({ page }, use) => {
        await use(new RegistrationPage(page));
    },

    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },

    searchPage: async ({ page }, use) => {
        await use(new SearchPage(page));
    },

    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },

    computerPage: async ({ page }, use) => {
        await use(new ComputerPage(page));
    },

    giftCardPage: async ({ page }, use) => {
        await use(new GiftCardPage(page));
    },

    shoppingCartPage: async ({ page }, use) => {
        await use(new ShoppingCartPage(page));
    },

    wishlistPage: async ({ page }, use) => {
        await use(new WishlistPage(page));
    },

    comparePage: async ({ page }, use) => {
        await use(new ComparePage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    }

});
