# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\TC_LoginSkip.spec.ts >> TC001
- Location: tests\e2e\TC_LoginSkip.spec.ts:5:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e5]:
      - generic [ref=e7]:
        - img [ref=e8]
        - generic [ref=e9]: Salesforce login
      - heading [level=2]
    - generic [ref=e10]:
      - text: © 2026 Salesforce, Inc. All rights reserved. |
      - link "Privacy" [ref=e11] [cursor=pointer]:
        - /url: https://www.salesforce.com/us/company/privacy
  - iframe [ref=e13]:
    - img [ref=f1e2]
  - generic: Login
  - iframe [ref=e14]:
    
```

# Test source

```ts
  1  |     import { Page } from "@playwright/test";
  2  | import path from "node:path";
  3  | 
  4  |    export class LoginPage {
  5  |         readonly page;
  6  |         readonly username;
  7  |         readonly password;
  8  |         readonly loginButton;
  9  | 
  10 |     constructor(page : Page) {
  11 |         this.page = page;
  12 |         this.username = page.getByLabel("username");
  13 |         this.password = page.getByLabel("password");
  14 |         this.loginButton =  page.locator("[value='Log In']");
  15 |     }
  16 | 
  17 |     //Launch Application
  18 |     async launchApplication(url : string) {
  19 |     this.page.goto(url);
  20 |     }
  21 | 
  22 |     //Enter username/email
  23 |     async enterUsername(username : string) {
> 24 |     await this.username.fill(username);
     |                         ^ Error: locator.fill: value: expected string, got undefined
  25 |     }
  26 | 
  27 |     //Enter password
  28 |     async enterPassword(password : string) {
  29 |     await this.password.fill(password);
  30 |     }
  31 | 
  32 |     //Click Login button
  33 |     async clickLoginButton(url : string) {
  34 |     await this.loginButton.click();
  35 |     await this.page.waitForURL(url);
  36 |     }
  37 | 
  38 |     //Save Storage State
  39 |     async saveStorageState(storagePath : string) {
  40 |        await this.page.context().storageState({path : `${storagePath}`})
  41 |     }
  42 | }
```