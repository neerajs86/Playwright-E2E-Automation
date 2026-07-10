# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\TC001.spec.ts >> TC001
- Location: tests\e2e\TC001.spec.ts:26:5

# Error details

```
Error: page.waitForURL: Target page, context or browser has been closed
=========================== logs ===========================
waiting for navigation to "https://testleaf.lightning.force.com/lightning/page/home" until "load"
============================================================
```

# Test source

```ts
  1  |     import { Page } from "@playwright/test";
  2  | 
  3  |    export class LoginPage {
  4  |         readonly page;
  5  |         readonly username;
  6  |         readonly password;
  7  |         readonly loginButton;
  8  | 
  9  |     constructor(page : Page) {
  10 |         this.page = page;
  11 |         this.username = page.getByLabel("username");
  12 |         this.password = page.getByLabel("password");
  13 |         this.loginButton =  page.locator("[value='Log In']");
  14 |     }
  15 | 
  16 |     //Launch Application
  17 |     async launchApplication(url : string) {
  18 |     this.page.goto(url);
  19 |     }
  20 | 
  21 |     //Enter username/email
  22 |     async enterUsername(username : string) {
  23 |     await this.username.fill(username);
  24 |     }
  25 | 
  26 |     //Enter password
  27 |     async enterPassword(password : string) {
  28 |     await this.password.fill(password);
  29 |     }
  30 | 
  31 |     //Click Login button
  32 |     async clickLoginButton(url : string) {
  33 |     await this.loginButton.click();
> 34 |     await this.page.waitForURL(url);
     |                     ^ Error: page.waitForURL: Target page, context or browser has been closed
  35 |     }
  36 | }
```