import { Locator, Page, expect } from "@playwright/test";
import stageValue from "../data/opportunity.json"

 export class EditOpportunityPage {
    readonly page : Page;
    readonly editButton : Locator;
    readonly staginDropDown : Locator;
    readonly stagingDropDownValue : Locator;
    readonly saveButton : Locator;

    constructor(page : Page) {
        this.page = page;
        this.editButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Opportunity.Edit'] [name='Edit']");
        this.staginDropDown = page.locator("[data-target-selection-name='sfdc:RecordField.Opportunity.StageName'] lightning-base-combobox");
        this.stagingDropDownValue = page.getByTitle(`${stageValue.stageName}`);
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

    async selectStageValue() {
        await this.stagingDropDownValue.click();
    }
    
    async clickSaveButton() {
        await this.saveButton.click();
    }
}