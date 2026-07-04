import {Page, Locator} from '@playwright/test'

export class HomePage {
    readonly page : Page;
    readonly appLauncher : Locator;
    readonly salesAppLink : Locator

    constructor(page : Page) {
        this.page = page;
        this.appLauncher = page.getByTitle("App Launcher");
        this.salesAppLink = page.locator("[data-label='Sales']");
    }

    async goToLoginPage(url : string) {
       await this.page.goto(url); 
    }

    //Click App Launcher icon
    async openAppLauncher() {
        await this.appLauncher.click();
    }

    //Click Sales Applications link
    async clickSalesAppLink() {
        await this.salesAppLink.click();
    }
}
