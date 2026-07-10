import {test} from "../../fixtures/salesforceFixture"
import { fixAppLaunchLoadIssue } from '../../utils/commonFunctions';
import { AccountsPage } from '../../pages/accountPage';
import { EditOpportunityPage } from '../../pages/editOpportunityPage';
import accountsData from "../../data/accounts.json"
import contactsData from "../../data/contacts.json"
import { generateRandomString } from '../../utils/commonFunctions';
import {getEnvironmentCredentials} from "../../utils/readEnvironmentConfig"
import { APP_URL } from "../../constants/url";
import { expect } from "@playwright/test";

let contactName : string;
let accountname = `${accountsData.accountName}_${generateRandomString(4)}`;
let salutation = `${contactsData.salutation}`;
let firstName = `${contactsData.firstName}_${generateRandomString(4)}`;
let lastName = `${contactsData.lastName}_${generateRandomString(4)}`;
let phone = `${accountsData.phone}`;
let department = `${accountsData.department}`;

test("TC002", async({SFHomePage, SFToastNotification, page}) => {

//Launch Application
await SFHomePage.launchApplication(APP_URL.BASE_PAGE);


//Enter username/email using 'getEnvironmentCredentials()' function
const { email, password } = await getEnvironmentCredentials();
//Enter username/email
await SFHomePage.enterUsername(email);
//Enter password
await SFHomePage.enterPassword(password);
//Click Login button
await SFHomePage.clickLoginButton(APP_URL.HOME_PAGE);

//Home page Fixture
//Click App Launcher icon
await SFHomePage.openAppLauncher();
//Click Sales Applications link
await SFHomePage.clickSalesAppLink();
//Fix load issue if it exists
fixAppLaunchLoadIssue(page);
await page.waitForLoadState("load");
const accountsPage = new AccountsPage(page);
//Click Accounts tab
accountsPage.navigateToAccountsTab();
await page.waitForLoadState("domcontentloaded");
await page.waitForSelector("//h1[text()='Accounts']");
//click New Button
accountsPage.clickNewButton();
await page.waitForSelector("//h2[text()='New Account']");
//Create New Lead from 'New Account' pop-up form
accountsPage.enterAccountName(accountname);
accountsPage.clickAccountSaveButton();
await page.waitForTimeout(1000);
await page.waitForLoadState("domcontentloaded");
console.log("Accounts name : " + accountname);
//Verify account name in the Toast 
await SFToastNotification.captureToastNotification(accountname);
//Click New button to create New Contact
accountsPage.clickNewContactButton();
await accountsPage.clickSalutationDropDown();
await accountsPage.selectSaluationValueFromDropDown(salutation);
await accountsPage.enterFirstName(firstName);
await accountsPage.enterLastName(lastName);
await accountsPage.clickSaveButton();
//Verify contact name in the Toast 
contactName = await accountsPage.getCompleteContactName(firstName, lastName);
console.log("Contacts name : " + contactName);
await SFToastNotification.captureToastNotification(contactName);

//Click Contacts tab
await accountsPage.navigateToContactsTab();
await page.waitForTimeout(1000);
await page.waitForLoadState("load");
await page.waitForSelector("//h1[text()='Contacts']");
await accountsPage.openContactInContactList(firstName, lastName);
await page.waitForLoadState("load");
await accountsPage.clickEditButton();
await accountsPage.enterPhoneNumber(phone);
await accountsPage.enterDepartmentName(department);
await accountsPage.clickSaveButton();
await SFToastNotification.captureToastNotification(contactName);
await page.waitForTimeout(1000);
await accountsPage.navigateToContactsTab();
await page.waitForTimeout(1000);
await page.waitForLoadState("load");
await page.waitForSelector("//h1[text()='Contacts']");
//Verify Contact name linked to Account name
expect(await accountsPage.verifyContactsInContactList(firstName, lastName)).toContain(firstName);
const verifyAccountName = await accountsPage.verifyAccountInContactList(accountname);
expect(verifyAccountName).toBe(accountname);
console.log(verifyAccountName);
const timeStamp = Date.now();
await page.screenshot({path : "screenshots/TC001_" +  ".png",  fullPage : true})
});
