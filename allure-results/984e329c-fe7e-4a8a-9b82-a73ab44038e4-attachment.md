# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\TC001.spec.ts >> TC001
- Location: tests\e2e\TC001.spec.ts:27:5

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
            - textbox "Username" [active] [ref=e16]: neera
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
    - generic [active]:
      - generic:
        - main
  - generic: Login
  - iframe [ref=e34]:
    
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
> 28 |     await this.password.fill(password);
     |                         ^ Error: locator.fill: value: expected string, got undefined
  29 |     }
  30 | 
  31 |     //Click Login button
  32 |     async clickLoginButton(url : string) {
  33 |     await this.loginButton.click();
  34 |     await this.page.waitForURL(url);
  35 |     }
  36 | }
```