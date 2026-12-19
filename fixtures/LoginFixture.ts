
import { test as base } from './TestFixture';

type LoginFixtures = {
    loggedInUser: boolean;
};

export const loginTest = base.extend<LoginFixtures>({

    loggedInUser: async ({ loginPage }, use) => {

        await loginPage.openLoginPage();

        await loginPage.login(
            'your-email@example.com',
            'your-password'
        );

        await use(true);
    }

});

export { expect } from '@playwright/test';
