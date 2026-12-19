
import { expect } from '@playwright/test';
import { test } from '../../fixtures/TestFixture';

// // TC_HOME_001 - Verify homepage loads successfully
// test('TC_HOME_001 - Verify homepage loads', async ({ homePage, page }) => {

//     await homePage.openHomePage();

//     await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

//     await expect(homePage.logo).toBeVisible();

// });

// // TC_HOME_002 - Verify website title
// test('TC_HOME_002 - Verify website title', async ({ homePage, page }) => {

//     await homePage.openHomePage();

//     await expect(page).toHaveTitle(/Demo Web Shop/);

// });

// // TC_HOME_003 - Verify website logo
// test('TC_HOME_003 - Verify website logo', async ({ homePage }) => {

//     await homePage.openHomePage();

//     await expect(homePage.logo).toBeVisible();

// });

// // TC_HOME_004 - Verify Register navigation
// test('TC_HOME_004 - Verify Register navigation', async ({ homePage, page }) => {

//     await homePage.openHomePage();

//     await homePage.clickRegister();

//     await expect(page).toHaveURL(/register/);

//     await expect(page.getByRole('heading', {
//         name: 'Register'
//     })).toBeVisible();

// });

// // TC_HOME_005 - Verify Login navigation
// test('TC_HOME_005 - Verify Login navigation', async ({ homePage, page }) => {

//     await homePage.openHomePage();

//     await homePage.clickLogin();

//     await expect(page).toHaveURL(/login/);

//     await expect(page.getByRole('heading', {
//         name: 'Welcome, Please Sign In!'
//     })).toBeVisible();

// });

// TC_HOME_006 - Verify shopping cart navigation
test('TC_HOME_006 - Verify shopping cart navigation', async ({ homePage, page }) => {

    await homePage.openHomePage();

    await homePage.clickShoppingCart();

    await expect(page).toHaveURL(/cart/);
    await expect(page.getByRole('heading', {
        name: 'Shopping cart'
    })).toBeVisible();

});

// TC_HOME_007 - Verify wishlist navigation
test('TC_HOME_007 - Verify wishlist navigation', async ({ homePage, page }) => {

    await homePage.openHomePage();

    await homePage.clickWishlist();

    await expect(page).toHaveURL(/wishlist/);
    await expect(page.getByRole('heading', {
        name: 'Wishlist'
    })).toBeVisible();

});

// TC_HOME_008 - Verify search box visibility
test('TC_HOME_008 - Verify search box visibility', async ({ homePage }) => {

    await homePage.openHomePage();

    await expect(homePage.searchBox).toBeVisible();
    await expect(homePage.searchButton).toBeVisible();

});

// TC_HOME_009 - Verify product search from homepage
test('TC_HOME_009 - Verify product search', async ({ homePage, page }) => {

    await homePage.openHomePage();

    await homePage.searchProduct('computer');

    await expect(page).toHaveURL(/search/);
    await expect(page.locator('.product-item').first()).toBeVisible();

});

// TC_HOME_010 - Verify category menu visibility
test('TC_HOME_010 - Verify category menu visibility', async ({ homePage }) => {

    await homePage.openHomePage();

    await expect(homePage.categoryMenu).toBeVisible();

});

// TC_HOME_011 - Verify Books category navigation
test('TC_HOME_011 - Verify Books category navigation', async ({ homePage, page }) => {

    await homePage.openHomePage();

    await homePage.selectCategory('Books');

    await expect(page).toHaveURL(/books/);
    await expect(page.getByRole('heading', {
        name: 'Books'
    })).toBeVisible();

});

// TC_HOME_012 - Verify footer visibility
test('TC_HOME_012 - Verify footer visibility', async ({ homePage, page }) => {

    await homePage.openHomePage();

    await expect(page.locator('.footer')).toBeVisible();

});