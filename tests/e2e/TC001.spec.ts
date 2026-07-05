import {expect} from '@playwright/test'
import {test} from "../../fixtures/salesforceFixture"
import { fixAppLaunchLoadIssue } from '../../utils/commonFunctions';
import { HomePage } from '../../pages/homePage';
import { LeadsPage } from '../../pages/leadsPage';
import { ToastNotifications } from '../../pages/captureToastNotification';
import leadsData from "../../data/leads.json"
import { generateRandomString } from '../../utils/commonFunctions';
import { LoginPage } from '../../pages/loginPage';
import { APP_URL } from "../../constants/url";


let leadName : any;
let firstName = `${leadsData.firstName}_${generateRandomString(4)}`;
let lastName = `${leadsData.lastName}_${generateRandomString(4)}`;
let companyName = `${leadsData.companyName}_${generateRandomString(4)}`;

test("TC001", async({SFLoginPage, SFHomePage, page}) => {
//Login page Fixture
const loginPage = new LoginPage(page);
//Launch Application
await loginPage.launchApplication(APP_URL.BASE_PAGE);
//Enter username/email
await loginPage.enterUsername("dilipkumar.rajendran@testleaf.com");
//Enter password
await loginPage.enterPassword("TestLeaf@2025");
//Click Login button
await loginPage.clickLoginButton(APP_URL.HOME_PAGE);

//Home page Fixture
const homePage = new HomePage(page);
//Click App Launcher icon
await homePage.openAppLauncher();
//Click Sales Applications link
await homePage.clickSalesAppLink();
//Fix load issue if it exists
fixAppLaunchLoadIssue(page);
await page.waitForLoadState("load");
const leadsPage = new LeadsPage(page);
//Click Leads tab
leadsPage.navigateToLeadsTab();
await page.waitForLoadState("domcontentloaded");
await page.waitForSelector("//h1[text()='Leads']");
//click New Button
leadsPage.clickNewButton();
await page.waitForSelector("//h2[text()='New Lead']");
//Create New Lead from 'New Lead' pop-up form
leadsPage.popUpToCreateNewLead(firstName, lastName, companyName); //this can be done in another way.
await page.waitForTimeout(1000);
await page.waitForLoadState("domcontentloaded");
leadName = await leadsPage.getCompleteLeadName();
console.log("Leads name : " + leadName);
//Verify lead name in the Toast 
await new ToastNotifications(page).captureToastNotification(leadName);
const timeStamp = Date.now();
await page.screenshot({path : "screenshots/TC001_" +  ".png",  fullPage : true})
});
