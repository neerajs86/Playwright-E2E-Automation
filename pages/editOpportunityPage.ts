import { Locator, Page, expect } from "@playwright/test";

 export class EditOpportunityPage {
    readonly page : Page;
    readonly editButton : Locator;
    readonly staginDropDown : Locator;
    readonly saveButton : Locator;

    constructor(page : Page) {
        this.page = page;
        this.editButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Opportunity.Edit'] [name='Edit']");
        this.staginDropDown = page.locator("[data-target-selection-name='sfdc:RecordField.Opportunity.StageName'] lightning-base-combobox");
        this.saveButton = page.locator("[name='SaveEdit']");
    }

    getOpportunityName(companyname : string): Locator {
        return this.page.getByText(companyname);
    }

    async verifyOpportunityTitle(companyname : string) {
        expect(await this.getOpportunityName(companyname).last().innerText()).toBe(companyname);
    }

    async clickEditOpportunity() {
        await this.editButton.click();
    }

    async clickStageDropDown() {
        await this.staginDropDown.click();
    }

    async selectStageValue(stagevalue : string) {
        await this.page.locator(`lightning-base-combobox-item span[title='${stagevalue}']`).click();
    }
    
    async clickSaveButton() {
        await this.saveButton.click();
    }
}