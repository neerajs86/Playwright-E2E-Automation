import {test as baseTest} from "@playwright/test"
import { HomePage } from "../pages/homePage";
import { ToastNotifications } from "../pages/captureToastNotification";
import { LeadsPage } from "../pages/leadsPage";


    type salesforceFixture = {
        SFHomePage : HomePage,
        SFToastNotification : ToastNotifications,
        SFLeadsPage : LeadsPage,
        environmentSetUp : string
    }

    export const test = baseTest.extend<salesforceFixture>({
    SFHomePage : async({page}, use) => {
        const sfHomePage = new HomePage(page);
        await use(sfHomePage);
    },
    SFToastNotification : async({page}, use) => {
        const sfToastNotification = new ToastNotifications(page);
        await use(sfToastNotification);
    },
    SFLeadsPage : async({page}, use) => {
        const sfLeadsPage = new LeadsPage(page);
        await use(sfLeadsPage);
    }
})