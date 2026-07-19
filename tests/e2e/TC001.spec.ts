import {test} from "../../fixtures/salesforceFixture"
import { fixAppLaunchLoadIssue } from '../../utils/commonFunctions';
import { EditOpportunityPage } from '../../pages/editOpportunityPage';
import leadsData from "../../data/leads.json";
import opportunityData from "../../data/opportunity.json"
import { generateRandomString } from '../../utils/commonFunctions';
import {getEnvironmentCredentials} from "../../utils/readEnvironmentConfig"
import { APP_URL } from "../../constants/url";

let leadName : any;
let salutation = `${leadsData.saluation}`;
let firstName = `${leadsData.firstName}_${generateRandomString(4)}`;
let lastName = `${leadsData.lastName}_${generateRandomString(4)}`;
let companyName = `${leadsData.companyName}_${generateRandomString(4)}`;
let stageValue = `${opportunityData.stageName}`;

//Use Storage state using test.use()
test.use({storageState : "data/loginStorage.json"});

test("TC001", async({SFHomePage, SFToastNotification, SFLeadsPage, page}) => {

/*****Skipping Login feature using storage state 
//Launch Application
await SFHomePage.launchApplication(APP_URL.BASE_PAGE);

//Enter username/email using 'getEnvironmentCredentials()' function
const { email, password } = await getEnvironmentCredentials();
await SFHomePage.enterUsername(email);
//Enter password
await SFHomePage.enterPassword(password);
//Click Login button
await SFHomePage.clickLoginButton(APP_URL.HOME_PAGE);
*******/

//Directly Launch Home Page using storage state
await SFHomePage.launchApplication(APP_URL.HOME_PAGE);
//Verify App Launcher Icon is visible or not
await SFHomePage.verifyAppLauncherIcon();

//Home page Fixture
//Click App Launcher icon
await SFHomePage.openAppLauncher();
//Click Sales Applications link
await SFHomePage.clickSalesAppLink();
//Fix load issue if it exists
fixAppLaunchLoadIssue(page);
await page.waitForLoadState("load");
//Click Leads tab
await SFLeadsPage.navigateToLeadsTab();
await page.waitForLoadState("domcontentloaded");
await page.waitForSelector("//h1[text()='Leads']");
//click New Button
await SFLeadsPage.clickNewButton();
await page.waitForSelector("//h2[text()='New Lead']");
//Create New Lead from 'New Lead' pop-up form
await SFLeadsPage.popUpToCreateNewLead(salutation, firstName, lastName, companyName); //this can be done in another way.
await page.waitForTimeout(1000);
await page.waitForLoadState("domcontentloaded");
leadName = await SFLeadsPage.getCompleteLeadName();
console.log("Leads name : " + leadName);
//Verify lead name in the Toast 
await SFToastNotification.captureToastNotification(leadName);
await SFLeadsPage.clickConvertButton();
await page.waitForTimeout(1000);
await SFLeadsPage.opportunityClick();
await SFLeadsPage.updateOpportunityName(`[Edit] ${companyName}`);
await page.waitForTimeout(1000);
await SFLeadsPage.clickConvertPopUpButton();
await page.waitForTimeout(1000);
await SFLeadsPage.clickOpportunityLink(`[Edit] ${companyName}`);
await page.waitForTimeout(1000);
const editOpportunityPage = new EditOpportunityPage(page);
await editOpportunityPage.verifyOpportunityTitle(`[Edit] ${companyName}`);
await editOpportunityPage.clickEditOpportunity();
await editOpportunityPage.clickStageDropDown();
await editOpportunityPage.selectStageValue(stageValue);
await editOpportunityPage.clickSaveButton();
//Verify opportunity name in the Toast 
await SFToastNotification.captureToastNotification(companyName);
const timeStamp = Date.now();
await page.screenshot({path : "screenshots/TC001_" +  ".png",  fullPage : true})
});
