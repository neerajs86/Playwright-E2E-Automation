# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\TC002.spec.ts >> TC002
- Location: tests\e2e\TC002.spec.ts:19:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[name=\'salutation\']')

```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic [ref=e2]:
      - generic [ref=e3]:
        - link "Skip to Navigation" [ref=e4] [cursor=pointer]:
          - /url: javascript:void(0);
        - link "Skip to Main Content" [ref=e5] [cursor=pointer]:
          - /url: javascript:void(0);
        - generic [ref=e6]:
          - button "Search" [ref=e12]:
            - img [ref=e14]
            - text: Search...
          - navigation "Global Header" [ref=e17]:
            - list [ref=e19]:
              - listitem [ref=e20]:
                - group [ref=e21]:
                  - button "This item doesn't support favorites" [ref=e23] [cursor=pointer]:
                    - generic [ref=e24]:
                      - img [ref=e28]
                      - tooltip "This item doesn't support favorites"
                  - button "Favorites list" [ref=e32] [cursor=pointer]:
                    - generic [ref=e33]:
                      - img [ref=e37]
                      - tooltip "Favorites list"
              - listitem [ref=e40]:
                - button "Global Actions" [disabled] [ref=e42]:
                  - img [ref=e46]
              - listitem [ref=e49]:
                - button "Guidance Center" [ref=e51] [cursor=pointer]:
                  - generic [ref=e52]:
                    - img [ref=e56]
                    - tooltip "Guidance Center"
              - listitem [ref=e59]:
                - button "Salesforce Help" [ref=e62] [cursor=pointer]:
                  - generic [ref=e63]:
                    - img [ref=e67]
                    - tooltip "Salesforce Help"
              - listitem [ref=e70]:
                - button "Setup" [ref=e76] [cursor=pointer]:
                  - generic [ref=e77]:
                    - img [ref=e81]
                    - tooltip "Setup"
              - listitem [ref=e84]:
                - button "Notifications" [ref=e87] [cursor=pointer]:
                  - generic [ref=e88]:
                    - img [ref=e93]
                    - tooltip "Notifications"
              - listitem [ref=e97]:
                - button "View profile" [ref=e100] [cursor=pointer]:
                  - generic [ref=e101]:
                    - tooltip "View profile"
      - generic [ref=e105]:
        - generic [ref=e108]:
          - generic [ref=e110]:
            - navigation "App" [ref=e111]:
              - button "App Launcher" [ref=e113] [cursor=pointer]:
                - generic [ref=e124]: App Launcher
            - heading "Sales" [level=1] [ref=e125]:
              - generic "Sales" [ref=e126]
          - navigation "Global" [ref=e129]:
            - list [ref=e130]:
              - listitem [ref=e131]:
                - link "Home" [ref=e132] [cursor=pointer]:
                  - /url: /lightning/page/home
                  - generic [ref=e133]: Home
              - listitem [ref=e134]:
                - link "Opportunities" [ref=e135] [cursor=pointer]:
                  - /url: /lightning/o/Opportunity/home
                  - generic [ref=e136]: Opportunities
                - button "Opportunities List" [ref=e140] [cursor=pointer]:
                  - img [ref=e144]
                  - generic [ref=e147]: Opportunities List
              - listitem [ref=e148]:
                - link "Leads" [ref=e149] [cursor=pointer]:
                  - /url: /lightning/o/Lead/home
                  - generic [ref=e150]: Leads
                - button "Leads List" [ref=e154] [cursor=pointer]:
                  - img [ref=e158]
                  - generic [ref=e161]: Leads List
              - listitem [ref=e162]:
                - link "Tasks" [ref=e163] [cursor=pointer]:
                  - /url: /lightning/o/Task/home
                  - generic [ref=e164]: Tasks
                - button "Tasks List" [ref=e168] [cursor=pointer]:
                  - img [ref=e172]
                  - generic [ref=e175]: Tasks List
              - listitem [ref=e176]:
                - link "Files" [ref=e177] [cursor=pointer]:
                  - /url: /lightning/o/ContentDocument/home
                  - generic [ref=e178]: Files
                - button "Files List" [ref=e182] [cursor=pointer]:
                  - img [ref=e186]
                  - generic [ref=e189]: Files List
              - listitem [ref=e190] [cursor=pointer]:
                - link "Accounts" [ref=e191]:
                  - /url: /lightning/o/Account/home
                  - generic [ref=e192]: Accounts
                - button "Accounts List" [ref=e196]:
                  - img [ref=e200]
                  - generic [ref=e203]: Accounts List
              - listitem [ref=e204]:
                - link "Contacts" [ref=e205] [cursor=pointer]:
                  - /url: /lightning/o/Contact/home
                  - generic [ref=e206]: Contacts
                - button "Contacts List" [ref=e210] [cursor=pointer]:
                  - img [ref=e214]
                  - generic [ref=e217]: Contacts List
              - listitem [ref=e218]:
                - link "Campaigns" [ref=e219] [cursor=pointer]:
                  - /url: /lightning/o/Campaign/home
                  - generic [ref=e220]: Campaigns
                - button "Campaigns List" [ref=e224] [cursor=pointer]:
                  - img [ref=e228]
                  - generic [ref=e231]: Campaigns List
              - listitem [ref=e232]:
                - link "Dashboards" [ref=e233] [cursor=pointer]:
                  - /url: /lightning/o/Dashboard/home
                  - generic [ref=e234]: Dashboards
                - button "Dashboards List" [ref=e238] [cursor=pointer]:
                  - img [ref=e242]
                  - generic [ref=e245]: Dashboards List
              - listitem [ref=e246]:
                - button "Show more navigation items" [ref=e248] [cursor=pointer]:
                  - generic [ref=e249]: More
                  - img [ref=e253]
                  - generic [ref=e256]: Show more navigation items
              - listitem [ref=e257]:
                - button "Edit nav items" [ref=e259] [cursor=pointer]:
                  - img [ref=e261]
                  - generic [ref=e264]: Edit nav items
        - main [ref=e266]:
          - generic [ref=e282]:
            - generic [ref=e291]:
              - generic [ref=e292]:
                - generic [ref=e293]:
                  - heading "Account Test_account_name__a5P6" [level=1] [ref=e303]:
                    - generic [ref=e305]: Account
                    - generic [ref=e306]: Test_account_name__a5P6
                  - button "View Account Hierarchy" [ref=e317] [cursor=pointer]:
                    - img [ref=e319]
                    - generic [ref=e322]: View Account Hierarchy
                - button "Follow" [ref=e327] [cursor=pointer]:
                  - generic [ref=e328]:
                    - img [ref=e332]
                    - text: Follow
                - generic [ref=e337]:
                  - generic "Edit" [ref=e338]:
                    - button "Edit" [ref=e343] [cursor=pointer]
                  - generic "Change Owner" [ref=e344]:
                    - button "Change Owner" [ref=e349] [cursor=pointer]
                  - generic "Delete" [ref=e350]:
                    - button "Delete" [ref=e355] [cursor=pointer]
                  - button "Show more actions" [ref=e357] [cursor=pointer]:
                    - img [ref=e359]
                    - generic [ref=e362]: Show more actions
              - generic [ref=e363]:
                - generic [ref=e365]:
                  - paragraph [ref=e366]: Type
                  - paragraph
                - generic [ref=e368]:
                  - paragraph [ref=e369]: Phone
                  - paragraph
                - generic [ref=e371]:
                  - paragraph [ref=e372]: Website
                  - paragraph
                - generic [ref=e374]:
                  - paragraph [ref=e375]: Account Owner
                  - paragraph [ref=e376]:
                    - generic [ref=e379]:
                      - generic [ref=e386]:
                        - link "Dilip Kumar" [ref=e387] [cursor=pointer]:
                          - /url: /lightning/r/User/005dN0000083XEBQA2/view
                          - generic [ref=e391]: Dilip Kumar
                        - button "Preview" [ref=e393] [cursor=pointer]:
                          - img [ref=e395]
                          - generic [ref=e398]: Preview
                      - button "Change Owner" [ref=e400] [cursor=pointer]:
                        - img [ref=e402]
                        - generic [ref=e405]: Change Owner
                - generic [ref=e407]:
                  - paragraph [ref=e408]: Industry
                  - paragraph
                - generic [ref=e410]:
                  - paragraph [ref=e411]: Billing Address
                  - paragraph
            - generic [ref=e413]:
              - generic [ref=e419]:
                - heading "Tabs" [level=2] [ref=e420]
                - generic "Tabs" [ref=e421]:
                  - generic [ref=e422]:
                    - heading "Tabs" [level=2] [ref=e423]
                    - tablist "Tabs" [ref=e425]:
                      - tab "Related" [selected] [ref=e426] [cursor=pointer]
                      - tab "Details" [ref=e427] [cursor=pointer]
                    - tabpanel "Related" [ref=e430]:
                      - generic [ref=e431]:
                        - article [ref=e436]:
                          - generic [ref=e438]:
                            - img [ref=e443]
                            - generic "We found no potential duplicates of this Account." [ref=e447]
                          - generic [ref=e449]: No duplicate rules are activated. Activate duplicate rules to identify potential duplicate records.
                        - generic [ref=e453]:
                          - article "Contacts" [ref=e459]:
                            - generic [ref=e464]:
                              - generic [ref=e466]:
                                - img [ref=e470]
                                - heading "Contacts (0)" [level=2] [ref=e472]:
                                  - link "Contacts (0)" [ref=e473] [cursor=pointer]:
                                    - /url: /lightning/r/Account/001dN00000x8AWTQA2/related/Contacts/view
                                    - generic "Contacts" [ref=e474]
                                    - generic "(0)" [ref=e475]
                              - generic "New" [ref=e479]:
                                - button "New" [active] [ref=e484] [cursor=pointer]
                          - article "Opportunities" [ref=e490]:
                            - generic [ref=e495]:
                              - generic [ref=e497]:
                                - img [ref=e501]
                                - heading "Opportunities (0)" [level=2] [ref=e503]:
                                  - link "Opportunities (0)" [ref=e504] [cursor=pointer]:
                                    - /url: /lightning/r/Account/001dN00000x8AWTQA2/related/Opportunities/view
                                    - generic "Opportunities" [ref=e505]
                                    - generic "(0)" [ref=e506]
                              - generic "New" [ref=e510]:
                                - button "New" [ref=e515] [cursor=pointer]
                          - article "Cases" [ref=e521]:
                            - generic [ref=e526]:
                              - generic [ref=e528]:
                                - img [ref=e532]
                                - heading "Cases (0)" [level=2] [ref=e534]:
                                  - link "Cases (0)" [ref=e535] [cursor=pointer]:
                                    - /url: /lightning/r/Account/001dN00000x8AWTQA2/related/Cases/view
                                    - generic "Cases" [ref=e536]
                                    - generic "(0)" [ref=e537]
                              - generic "New" [ref=e541]:
                                - button "New" [ref=e546] [cursor=pointer]
                          - article [ref=e553]:
                            - generic [ref=e554]:
                              - img [ref=e556]
                              - heading "Partners" [level=2] [ref=e557]
                          - article [ref=e564]:
                            - generic [ref=e565]:
                              - img [ref=e567]
                              - heading "Notes & Attachments" [level=2] [ref=e568]
              - generic [ref=e575]:
                - heading "Tabs" [level=2] [ref=e576]
                - generic "Tabs" [ref=e577]:
                  - generic [ref=e578]:
                    - heading "Tabs" [level=2] [ref=e579]
                    - tablist "Tabs" [ref=e581]:
                      - tab "Activity" [selected] [ref=e582] [cursor=pointer]
                      - tab "Chatter" [ref=e583] [cursor=pointer]
                    - tabpanel "Activity" [ref=e586]:
                      - generic [ref=e592]:
                        - heading "Activity Publisher" [level=2] [ref=e593]
                        - group [ref=e595]:
                          - generic [ref=e597]:
                            - button "Email" [ref=e598] [cursor=pointer]:
                              - generic [ref=e600]:
                                - img [ref=e602]
                                - generic [ref=e605]: Email
                              - generic: Email
                            - button "More Email Actions" [ref=e607] [cursor=pointer]:
                              - img [ref=e609]
                              - generic [ref=e612]: More Email Actions
                        - heading "Activity Timeline" [level=2] [ref=e613]
                        - generic [ref=e615]:
                          - link "Skip to the bottom of the activity timeline" [ref=e616] [cursor=pointer]:
                            - /url: javascript:void(0);
                          - generic [ref=e618]:
                            - generic [ref=e620]: "Filters: All time • All activities • All types"
                            - button "Timeline Settings" [ref=e621] [cursor=pointer]:
                              - img [ref=e623]
                              - generic [ref=e626]: Timeline Settings
                          - generic [ref=e629]:
                            - button "Refresh" [ref=e630] [cursor=pointer]
                            - text: •
                            - button "Expand All. Show details for activities in the timeline." [ref=e631] [cursor=pointer]: Expand All
                            - text: •
                            - button "View All" [ref=e632] [cursor=pointer]
                          - generic [ref=e634]:
                            - heading "Upcoming & Overdue" [level=3] [ref=e635]:
                              - button "Upcoming & Overdue" [expanded] [ref=e636] [cursor=pointer]:
                                - img [ref=e638]
                                - text: Upcoming & Overdue
                            - generic [ref=e641]:
                              - generic:
                                - list
                              - generic [ref=e644]:
                                - text: No activities to show.
                                - text: Get started by sending an email, scheduling a task, and more.
                          - status [ref=e645]:
                            - generic [ref=e646]: No past activity. Past meetings and tasks marked as done show up here.
                          - link "Skip to the top of the activity timeline" [ref=e647] [cursor=pointer]:
                            - /url: javascript:void(0);
      - generic:
        - contentinfo "Utility Bar":
          - list [ref=e652]:
            - listitem [ref=e653]:
              - button "To Do List" [ref=e656] [cursor=pointer]:
                - img [ref=e660]
                - generic [ref=e663]: To Do List
    - dialog [ref=e666]:
      - generic [ref=e667]:
        - button "Cancel and close" [ref=e668] [cursor=pointer]:
          - img [ref=e670]
          - generic [ref=e673]: Cancel and close
        - status [ref=e674]
  - status [ref=e675]: Success notification.Account "Test_account_name__a5P6" was created. Press Control + F6 to navigate to the next toast notification or focusable region.
```

# Test source

```ts
  1   | import {Page, Locator} from "@playwright/test"
  2   | 
  3   | export class AccountsPage {
  4   |     readonly page : Page;
  5   |     readonly accountsTab : Locator;
  6   |     readonly newButton : Locator;
  7   |     readonly accountName : Locator;
  8   |     readonly saveButton : Locator;
  9   |     readonly newContactButton : Locator;
  10  |     readonly salutationDropDown : Locator;
  11  |     readonly firstName : Locator;
  12  |     readonly lastName : Locator;
  13  |     readonly contactsTab : Locator;
  14  |     readonly lastActivityColumn : Locator;
  15  |     readonly editContactButton : Locator;
  16  |     readonly phoneNumber : Locator;
  17  |     readonly departmentName : Locator;
  18  | 
  19  |     constructor (page : Page) {
  20  |         this.page = page;
  21  |         this.accountsTab = page.locator("a[title='Accounts']");
  22  |         this.newButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Account.New'] a[title='New']");
  23  |         this.accountName = page.locator("[name='Name']");
  24  |         this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
  25  |         this.newContactButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Contact.NewContact'] [name='NewContact']");
  26  |         this.salutationDropDown = page.locator("[name='salutation']");
  27  |         this.firstName = page.getByPlaceholder("First Name");
  28  |         this.lastName = page.getByPlaceholder("Last Name");
  29  |         this.saveButton = page.locator("lightning-button button[name='SaveEdit']");
  30  |         this.contactsTab = page.locator("a[title='Contacts']");
  31  |         this.editContactButton = page.locator("[data-target-selection-name='sfdc:StandardButton.Contact.Edit'] [name='Edit']");
  32  |         this.phoneNumber = page.locator("[name='Phone']");
  33  |         this.departmentName = page.locator("[name='Department']");
  34  |         this.lastActivityColumn = page.locator("//a//span[text()='Last Activity']");
  35  |     }
  36  | 
  37  |     findAndOpenAccount(accountname : string) : Locator {
  38  |         return this.page.getByTitle(accountname);
  39  |     }
  40  |     
  41  |     selectSalutationValue(saluationvalue : string) : Locator {
  42  |         return this.page.getByTitle(saluationvalue);
  43  |     }
  44  |     
  45  |     async getCompleteContactName(firstname : string, lastname : string) : Promise<string> {
  46  |         return await this.page.locator(`//span[text()='${firstname} ${lastname}']`).innerText();
  47  |     }
  48  | 
  49  |     async navigateToAccountsTab() {
  50  |         await this.accountsTab.click();
  51  |     }
  52  | 
  53  |     async clickNewButton() {
  54  |         await this.newButton.click();
  55  |     }
  56  | 
  57  |     async enterAccountName(accountname : string) {
  58  |         await this.accountName.fill(accountname);
  59  |     }
  60  | 
  61  |     async clickAccountSaveButton() {
  62  |         await this.saveButton.click();
  63  |     }
  64  | 
  65  |     async openAccountName(accountname : string) {
  66  |         await this.findAndOpenAccount(accountname).click();
  67  |     }
  68  | 
  69  |     async clickNewContactButton() {
  70  |         await this.newContactButton.click();
  71  |     }
  72  |     
  73  |     async clickSalutationDropDown() {
> 74  |         await this.salutationDropDown.click();
      |                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  75  |     }
  76  | 
  77  |     async selectSaluationValueFromDropDown(salutationvalue : string) {
  78  |         await this.selectSalutationValue(salutationvalue).click();
  79  |     }
  80  | 
  81  |     async enterFirstName(firstname : string) {
  82  |         await this.firstName.fill(firstname);
  83  |     }
  84  | 
  85  |     async enterLastName(lastname : string) {
  86  |         await this.lastName.fill(lastname);
  87  |     }
  88  | 
  89  |     async clickSaveButton() {
  90  |         await this.saveButton.click();
  91  |     }
  92  | 
  93  |     async navigateToContactsTab() {
  94  |         await this.contactsTab.click();
  95  |     }
  96  | 
  97  |     async sortContactListByLatest() {
  98  |         await this.lastActivityColumn.click();
  99  |     }
  100 | 
  101 |     async clickEditButton() {
  102 |         await this.editContactButton.click();
  103 |     }
  104 |     
  105 |     async enterPhoneNumber(phone : string) {
  106 |         await this.phoneNumber.fill(phone);
  107 |     }
  108 |     
  109 |     async enterDepartmentName(department : string) {
  110 |         await this.departmentName.fill(department);
  111 |     }
  112 | 
  113 |     async openContactInContactList(firstname : string, lastname : string) {
  114 |         await this.page.locator(`a[title='${firstname} ${lastname}']`).click();
  115 |     }
  116 | 
  117 |     async verifyContactsInContactList(firstname : string, lastname : string) {
  118 |         return this.page.locator("//*[@data-label='Name']//span[text()='"+ firstname + " " + lastname + "']").innerText();
  119 |     }
  120 | 
  121 |     async verifyAccountInContactList(accountname : string) : Promise<string> {
  122 |        return this.page.locator(`//*[@data-label='Account Name']//span[text()='${accountname}']`).last().innerText();
  123 |     }
  124 | 
  125 | }
```