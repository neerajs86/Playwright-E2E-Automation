import { test, chromium, type BrowserContext, type Page } from '@playwright/test';
import * as path from 'path';

// Define a stable path for your browser profile data folder
const userDataDir = path.resolve(__dirname, '../contextProfileData');

test('Persistent Context with TypeScript', async () => {
  // 1. Launch the persistent context explicitly typing the variable
  const context: BrowserContext = await chromium.launchPersistentContext(userDataDir, {
    headless: false, // Run headful so you can see or complete manual actions
    permissions: ['geolocation', 'notifications'],
  });

  // 2. Open a new page from your persistent context
  const page: Page = await context.newPage();

  // 3. Navigate to your target application
  await page.goto('https://github.com/login');

  // 4. Conditional login logic based on current auth state
  const loginFormVisible = await page.locator("//h1[text()='Sign in to GitHub']").isVisible();

  if (loginFormVisible) {
    console.log('Session expired or not logged in. Performing login...');
    
    // Fill out your credentials here
    await page.locator('input[name="login"]').fill('neerajsetiafile@gmail.com');
    await page.locator('input[name="password"]').fill('cuteeyes@77');
    await page.locator('input[type="submit"]').click();
    
    // Crucial: Wait for successful navigation to ensure cookies are written to disk
    await page.waitForURL('https://github.com/');
    console.log("Login completed. Session saved to persistent directory.");
  } else {
    console.log("Found an active session. Bypassing login step entirely here.");
  }

  // 5. Perform your actual test actions on the authenticated page
  await page.goto('https://github.com/settings/profile');
  
  // 6. Always gracefully close the context to save session changes to disk
  await context.close();
});
