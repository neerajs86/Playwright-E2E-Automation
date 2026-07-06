import {test as baseTest} from "@playwright/test"
import { LoginPage } from "../pages/loginPage";
import { HomePage } from "../pages/homePage";
import { ToastNotifications } from "../pages/captureToastNotification";


    type salesforceFixture = {
        SFLoginPage : LoginPage,
        SFHomePage : HomePage,
        SFToastNotification : ToastNotifications
    }

    export const test = baseTest.extend<salesforceFixture>({
    SFLoginPage : async({page}, use) => {
        const sfLoginPage = new LoginPage(page);
        await use(sfLoginPage);
    },
    SFHomePage : async({page}, use) => {
        const sfHomePage = new HomePage(page);
        await use(sfHomePage);
    },
    SFToastNotification : async({page}, use) => {
        const sfToastNotification = new ToastNotifications(page);
        await use(sfToastNotification);
    }
})