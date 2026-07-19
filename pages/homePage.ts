import {Page, Locator} from '@playwright/test'
import { LoginPage } from './loginPage';

export class HomePage extends LoginPage {
    readonly page : Page;
    readonly appLauncher : Locator;
    readonly salesAppLink : Locator

    constructor(page : Page) {
        super(page);
        this.page = page;
        this.appLauncher = page.getByTitle("App Launcher");
        this.salesAppLink = page.locator("[data-label='Sales']");
    }

    //Click App Launcher icon
    async openAppLauncher() {
        await this.appLauncher.click();
    }

    //Verify App Launcher Icon
    async verifyAppLauncherIcon() : Promise<boolean> {
        return this.appLauncher.isVisible();
    }

    //Click Sales Applications link
    async clickSalesAppLink() {
        await this.salesAppLink.click();
    }
}
