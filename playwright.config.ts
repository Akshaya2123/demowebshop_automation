
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    // Location of functional test files
    testDir: './tests',

    // Run independent test files in parallel
    fullyParallel: true,

    // CI configurations
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,

    // Test reports
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Common settings for all browsers
    use: {

        // Website URL
        baseURL: 'https://demowebshop.tricentis.com',

        // Capture trace when test is retried
        trace: 'on-first-retry',

        // Capture screenshot when test fails
        screenshot: 'only-on-failure',

        // Record video when test fails
        video: 'retain-on-failure',

        // Run browser in background
        headless: true

    },

    // Browser configurations
    projects: [

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari']
            }
        }

    ]

});
