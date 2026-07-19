# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: persistenceContext.spec.ts >> Persitent Context
- Location: tests\persistenceContext.spec.ts:5:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test, expect, chromium} from "@playwright/test"
  2  | 
  3  | const userDataDir = "./contextProfileData"
  4  | 
  5  | test("Persitent Context", async({}) =>{
  6  | const persistentContext = await chromium.launchPersistentContext(userDataDir, {
  7  |     headless : false,
  8  |     //httpCredentials : {username : "pavanol", password : "test@123"},
  9  |     permissions : ['notifications']
  10 | });
  11 | 
  12 | const page = await persistentContext.newPage();
  13 | await page.goto("https://demoblaze.com/");
  14 | const loginButton = page.locator("#login2");
  15 | if (await loginButton.isVisible()) {
  16 |     await loginButton.click();
  17 | await page.locator("#loginusername").fill("pavanol");
  18 | await page.locator("#loginpassword").fill("test@123");
  19 | await page.locator("[onclick='logIn()']").click();
  20 | // Wait for the "Welcome pavanol" text to appear to confirm the session is saved
  21 | await page.waitForSelector("#nameofuser", { state: "visible" });
  22 |     console.log("Login successful and session saved.")
  23 | } else {
  24 |     console.log("Already logged in from a previous session!");
  25 |     // Verify the logged-in user element is visible
  26 |     await page.waitForSelector("#nameofuser", { state: "visible" });
  27 |   }
  28 |   await persistentContext.close();
> 29 | await page.waitForTimeout(2000);
     |            ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  30 | });
```