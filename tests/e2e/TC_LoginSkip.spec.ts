import {test} from "../../fixtures/salesforceFixture"
import {getEnvironmentCredentials} from "../../utils/readEnvironmentConfig"
import { APP_URL } from "../../constants/url";

test("TC001", async({SFHomePage}) => {
//Launch Application
await SFHomePage.launchApplication(APP_URL.BASE_PAGE);

//Enter username/email using 'getEnvironmentCredentials()' function
const { email, password } = await getEnvironmentCredentials();
await SFHomePage.enterUsername(email);
//Enter password
await SFHomePage.enterPassword(password);
//Click Login button
await SFHomePage.clickLoginButton(APP_URL.HOME_PAGE);
//Verify App Launcher Icon is visible or not
await SFHomePage.verifyAppLauncherIcon();
await SFHomePage.saveStorageState("data/loginStorage.json");
});
