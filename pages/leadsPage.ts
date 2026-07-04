import {expect, Page, Locator} from '@playwright/test'
import leadsData from "../data/leads.json"
import { generateRandomString } from '../utils/commonFunctions';
import { ToastNotifications } from './captureToastNotification';

    export class LeadsPage {
        readonly page : Page;
        readonly leadsLink : Locator;
        readonly newButton : Locator;
        readonly salutationDropDown : Locator; 
        readonly salutationValue : Locator;
        readonly firstName : Locator;
        readonly lastName : Locator;
        readonly companyName : Locator;
        readonly saveButton : Locator;
        readonly toastText : Locator;
        readonly completeLeadName : Locator;

    constructor(page : Page) {
        this.page = page;
        this.leadsLink = page.locator("a[title='Leads']");
        this.newButton = page.locator("a[title='New']");
        this.salutationDropDown = page.locator("[name='salutation']");
        this.salutationValue = page.getByTitle(`${leadsData.saluation}`);
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.companyName = page.locator("[name='Company']");
        this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
        this.toastText = page.locator("[data-aura-class='forceActionsText']");
        this.completeLeadName = page.locator("slot[name='primaryField']");
    }

    async navigateToLeadsTab() {
        await this.leadsLink.click();
    }

    async clickNewButton() {
        await this.newButton.click();
    }

    async popUpToCreateNewLead(firstName : string, lastName : string, companyName : string) {
        await this.salutationDropDown.click();
        await this.salutationValue.click();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.companyName.fill(companyName);
        console.log("Company name : " + await this.companyName.inputValue());
        expect(await this.saveButton.isVisible()).toBeTruthy();
        console.log("Visible : " + await this.saveButton.isVisible());
        console.log("Enabled : " + await this.saveButton.isDisabled());
        await this.saveButton.click();
    }

    async getCompleteLeadName() : Promise<string> {
        const leadName = await this.completeLeadName.innerText()
        return leadName;
    }
}