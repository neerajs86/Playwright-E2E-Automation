import {expect} from '@playwright/test'
import {test} from "../../fixtures/salesforceFixture"
import { fixAppLaunchLoadIssue } from '../../utils/commonFunctions';
import { LeadsPage } from '../../pages/leadsPage';
import { EditOpportunityPage } from '../../pages/editOpportunityPage';
import leadsData from "../../data/leads.json"
import { generateRandomString } from '../../utils/commonFunctions';
import { APP_URL } from "../../constants/url";


let leadName : any;
let firstName = `${leadsData.firstName}_${generateRandomString(4)}`;
let lastName = `${leadsData.lastName}_${generateRandomString(4)}`;
let companyName = `${leadsData.companyName}_${generateRandomString(4)}`;

test("TC001", async({SFLoginPage, SFHomePage, SFToastNotification, page}) => {
//Login page Fixture
//Launch Application
await SFLoginPage.launchApplication(APP_URL.BASE_PAGE);
//Enter username/email
await SFLoginPage.enterUsername("dilipkumar.rajendran@testleaf.com");
//Enter password
await SFLoginPage.enterPassword("TestLeaf@2025");
//Click Login button
await SFLoginPage.clickLoginButton(APP_URL.HOME_PAGE);

//Home page Fixture
//Click App Launcher icon
await SFHomePage.openAppLauncher();
//Click Sales Applications link
await SFHomePage.clickSalesAppLink();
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
await SFToastNotification.captureToastNotification(leadName);
leadsPage.clickConvertButton();
await page.waitForTimeout(1000);
leadsPage.opportunityClick();
leadsPage.updateOpportunityName(`[Edit] ${companyName}`);
await page.waitForTimeout(1000);
leadsPage.clickConvertPopUpButton();
await page.waitForTimeout(1000);
leadsPage.clickOpportunityLink(`[Edit] ${companyName}`);
await page.waitForTimeout(1000);
const editOpportunityPage = new EditOpportunityPage(page);
await editOpportunityPage.verifyOpportunityTitle(`[Edit] ${companyName}`);
await editOpportunityPage.clickEditOpportunity();
await editOpportunityPage.clickStageDropDown();
await editOpportunityPage.clickStageDropDown();
await editOpportunityPage.clickSaveButton();
//Verify opportunity name in the Toast 
await SFToastNotification.captureToastNotification(companyName);
const timeStamp = Date.now();
await page.screenshot({path : "screenshots/TC001_" +  ".png",  fullPage : true})
});
