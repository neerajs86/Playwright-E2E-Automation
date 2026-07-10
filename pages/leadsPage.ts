import {expect, Page, Locator} from '@playwright/test'

    export class LeadsPage {
        readonly page : Page;
        readonly leadsTab : Locator;
        readonly newButton : Locator;
        readonly salutationDropDown : Locator; 
        readonly firstName : Locator;
        readonly lastName : Locator;
        readonly companyName : Locator;
        readonly saveButton : Locator;
        readonly toastText : Locator;
        readonly completeLeadName : Locator;
        readonly convertButton : Locator
        readonly opportunityName : Locator;
        readonly opportunityButton : Locator;
        readonly convertLeadTitle : Locator;
        readonly convertPopUpButton : Locator;
        readonly leadConvertSuccessMessage : Locator;

    constructor(page : Page) {
        this.page = page;
        this.leadsTab = page.locator("a[title='Leads']");
        this.newButton = page.getByRole("button", {name : "New"});
        this.salutationDropDown = page.locator("[name='salutation']");
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.companyName = page.locator("[name='Company']");
        this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
        this.toastText = page.locator("[data-aura-class='forceActionsText']");
        this.completeLeadName = page.locator("slot[name='primaryField']");
        this.convertButton = page.locator("//button[text()='Convert']");
        this.convertLeadTitle = page.locator("//*[text()='Convert Lead ']");
        this.opportunityButton = page.locator("(//*[@class='createPanelCollapsed']//button)[2]");
        this.opportunityName = page.locator("(//*[text()='Opportunity Name']/following::input)[1]");
        this.convertPopUpButton = page.locator("//button[text()='Convert']").last();
        this.leadConvertSuccessMessage = page.locator("//h2[text()='Your lead has been converted']");
    }

    enterSalutationValue(saluationvalue : string) : Locator {
        return this.page.getByTitle(saluationvalue);
    }
      
    //Custom dynamic locator method
    getOpportunityName(companyname : string): Locator {
        return this.page.getByTitle(companyname);
    }
    verifyOpportunityName(companyname : string): Locator {
        return this.page.getByText(companyname);
    }

    async navigateToLeadsTab() {
        await this.leadsTab.click();
    }

    async clickNewButton() {
        await this.newButton.click();
    }

    async popUpToCreateNewLead(saluationvalue : string, firstname : string, lastname : string, companyname : string) {
        await this.salutationDropDown.click();
        await this.enterSalutationValue(saluationvalue).click();
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.companyName.fill(companyname);
        console.log("Company name : " + await this.companyName.inputValue());
        // expect(await this.saveButton.isVisible()).toBe(true);
        // console.log("Visible : " + await this.saveButton.isVisible());
        // console.log("Enabled : " + await this.saveButton.isDisabled());
        await this.saveButton.click();
    }

    async getCompleteLeadName() : Promise<string> {
        const leadName = await this.completeLeadName.innerText()
        return leadName;
    }

    async clickConvertButton() {
        await this.convertButton.click();
        expect(await this.convertLeadTitle.innerText()).toBe("Convert Lead");
    }

    async opportunityClick() {
        await this.opportunityButton.click();
    }

    async updateOpportunityName(oppname : string) {
        await this.opportunityName.fill(oppname);
    }
    
    async clickConvertPopUpButton() {
        await this.convertPopUpButton.click();
        //expect(await this.leadConvertSuccessMessage.innerText()).toBe("Your lead has been converted");
    }

    async clickOpportunityLink(companyname : string) {
        await this.getOpportunityName(companyname).last().click();
        expect(await this.verifyOpportunityName(companyname).last().innerText()).toBe(companyname);
    }
}