    import { Locator, Page } from "@playwright/test";

   export class LoginPage {
        readonly page;
        readonly username;
        readonly password;
        readonly loginButton;

    constructor(page : Page) {
        this.page = page;
        this.username = page.getByLabel("username");
        this.password = page.getByLabel("password");
        this.loginButton =  page.locator("[value='Log In']");
    }

    //Launch Application
    async launchApplication(url : string) {
    this.page.goto(url);
    }

    //Enter username/email
    async enterUsername(username : string) {
    await this.username.fill(username);
    }

    //Enter password
    async enterPassword(password : string) {
    await this.password.fill(password);
    }

    //Click Login button
    async clickLoginButton(url : string) {
    await this.loginButton.click();
    await this.page.waitForURL(url);
    }
}