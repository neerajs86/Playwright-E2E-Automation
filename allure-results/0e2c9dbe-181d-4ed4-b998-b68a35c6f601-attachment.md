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
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e5]:
      - generic [ref=e7]:
        - img [ref=e8]
        - generic [ref=e9]: Salesforce login
      - generic [ref=e11]:
        - generic [ref=e12]:
          - heading "Salesforce login" [level=1] [ref=e13]
          - generic [ref=e14]:
            - text: Username
            - textbox "Username" [active] [ref=e16]
          - text: Password
          - textbox "Password" [ref=e17]
          - button "Log In" [ref=e18] [cursor=pointer]
          - generic [ref=e19]:
            - checkbox "Remember me" [ref=e20]
            - generic [ref=e21]: Remember me
        - generic [ref=e22]:
          - link "Forgot Your Password?" [ref=e23] [cursor=pointer]:
            - /url: /secur/forgotpassword.jsp?locale=us
          - link "Use Custom Domain" [ref=e24] [cursor=pointer]:
            - /url: javascript:void(0);
        - generic [ref=e25]: or
        - link "Log In with Email" [ref=e26] [cursor=pointer]:
          - /url: https://welcome.salesforce.com?ref=lsc
      - generic [ref=e27]:
        - paragraph [ref=e28]: Not a customer?
        - link "Try for Free" [ref=e29] [cursor=pointer]:
          - /url: https://www.salesforce.com/form/trial/freetrial.jsp?d=70130000000Enus
    - generic [ref=e30]:
      - text: © 2026 Salesforce, Inc. All rights reserved. |
      - link "Privacy" [ref=e31] [cursor=pointer]:
        - /url: https://www.salesforce.com/us/company/privacy
  - iframe [ref=e33]:
    - main [ref=f1e3]:
      - article [ref=f1e7]:
        - generic [ref=f1e9]:
          - generic [ref=f1e10]:
            - heading "Get Salesforce for free. No credit card required, no software to install." [level=2] [ref=f1e11]
            - generic [ref=f1e12]:
              - paragraph [ref=f1e13]: "With your free CRM, you get:"
              - list [ref=f1e14]:
                - listitem [ref=f1e15]: Up to 2 users with no time limits
                - listitem [ref=f1e16]: Quick and easy set-up with guided onboarding
                - listitem [ref=f1e17]: Sales, service, and email marketing together in one place
                - listitem [ref=f1e18]: A free Slack workspace for collaborating with partners
          - 'link "Get free CRM: Get Salesforce for free. No credit card required, no software to install." [ref=f1e21] [cursor=pointer]':
            - /url: https://www.salesforce.com/form/signup/free-crm/?d=pb
            - text: Get free CRM
  - generic: Login
  - iframe [ref=e34]:
    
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
  12 |         this.username = page.getByLabel("Username");
  13 |         this.password = page.getByLabel("Password");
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