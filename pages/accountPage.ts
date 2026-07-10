import {Page, Locator} from "@playwright/test"

export class AccountsPage {
    readonly page : Page;
    readonly accountsTab : Locator;
    readonly newButton : Locator;
    readonly accountName : Locator;
    readonly saveButton : Locator;
    readonly newContactButton : Locator;
    readonly salutationDropDown : Locator;
    readonly firstName : Locator;
    readonly lastName : Locator;
    readonly contactsTab : Locator;
    readonly lastActivityColumn : Locator;
    readonly editContactButton : Locator;
    readonly phoneNumber : Locator;
    readonly departmentName : Locator;

    constructor (page : Page) {
        this.page = page;
        this.accountsTab = page.locator("a[title='Accounts']");
        this.newButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Account.New'] a[title='New']");
        this.accountName = page.locator("[name='Name']");
        this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
        this.newContactButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Contact.NewContact'] [name='NewContact']");
        this.salutationDropDown = page.locator("[name='salutation']");
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
        this.contactsTab = page.locator("a[title='Contacts']");
        this.editContactButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Contact.Edit'] [name='Edit']");
        this.phoneNumber = page.locator("[name='Phone']");
        this.departmentName = page.locator("[name='Department']");
        this.lastActivityColumn = page.locator("//a//span[text()='Last Activity']");
    }

    findAndOpenAccount(accountname : string) : Locator {
        return this.page.getByTitle(accountname);
    }
    
    selectSalutationValue(saluationvalue : string) : Locator {
        return this.page.getByTitle(saluationvalue);
    }
    
    async getCompleteContactName(firstname : string, lastname : string) : Promise<string> {
        return await this.page.locator(`//span[text()='${firstname} ${lastname}']`).innerText();
    }

    async navigateToAccountsTab() {
        await this.accountsTab.click();
    }

    async clickNewButton() {
        await this.newButton.click();
    }

    async enterAccountName(accountname : string) {
        await this.accountName.fill(accountname);
    }

    async clickAccountSaveButton() {
        await this.saveButton.click();
    }

    async openAccountName(accountname : string) {
        await this.findAndOpenAccount(accountname).click();
    }

    async clickNewContactButton() {
        await this.newContactButton.click();
    }
    
    async clickSalutationDropDown() {
        await this.salutationDropDown.click();
    }

    async selectSaluationValueFromDropDown(salutationvalue : string) {
        await this.selectSalutationValue(salutationvalue).click();
    }

    async enterFirstName(firstname : string) {
        await this.firstName.fill(firstname);
    }

    async enterLastName(lastname : string) {
        await this.lastName.fill(lastname);
    }

    async clickSaveButton() {
        await this.saveButton.click();
    }

    async navigateToContactsTab() {
        await this.contactsTab.click();
    }

    async sortContactListByLatest() {
        await this.lastActivityColumn.click();
    }

    async clickEditButton() {
        await this.editContactButton.click();
    }
    
    async enterPhoneNumber(phone : string) {
        await this.phoneNumber.fill(phone);
    }
    
    async enterDepartmentName(department : string) {
        await this.departmentName.fill(department);
    }

    async openContactInContactList(firstname : string, lastname : string) {
        await this.page.locator(`a[title='${firstname} ${lastname}']`).click();
    }

    async verifyContactsInContactList(firstname : string, lastname : string) {
        return this.page.locator("//*[@data-label='Name']//span[text()='"+ firstname + " " + lastname + "']").innerText();
    }

    async verifyAccountInContactList(accountname : string) : Promise<string> {
       return this.page.locator(`//*[@data-label='Account Name']//span[text()='${accountname}']`).last().innerText();
    }

}