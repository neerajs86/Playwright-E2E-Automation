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
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//h1[text()=\'Accounts\']') to be visible
    - waiting for" https://testleaf.lightning.force.com/one/one.app" navigation to finish...
    - navigated to "https://testleaf.lightning.force.com/one/one.app"

```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('a[title=\'Accounts\']')
    - waiting for" https://testleaf.lightning.force.com/one/one.app" navigation to finish...
    - navigated to "https://testleaf.lightning.force.com/one/one.app"
    - locator resolved to <a tabindex="-1" title="Accounts" draggable="false" lwc-36tt0lfbeud="" aria-current="false" href="/lightning/o/Account/home" class="slds-context-bar__label-action dndItem">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    51 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - link "Skip to Navigation" [ref=e4] [cursor=pointer]:
        - /url: javascript:void(0);
      - link "Skip to Main Content" [ref=e5] [cursor=pointer]:
        - /url: javascript:void(0);
      - generic [ref=e6]:
        - button "Search" [ref=e10]:
          - img [ref=e12]
          - text: Search...
        - navigation "Global Header" [ref=e15]:
          - list [ref=e18]:
            - listitem [ref=e19]:
              - group [ref=e20]:
                - button "This item doesn't support favorites" [ref=e22] [cursor=pointer]:
                  - generic [ref=e23]:
                    - img [ref=e27]
                    - tooltip "This item doesn't support favorites"
                - button "Favorites list" [ref=e31] [cursor=pointer]:
                  - generic [ref=e32]:
                    - img [ref=e36]
                    - tooltip "Favorites list"
            - listitem [ref=e39]:
              - button "Global Actions" [disabled] [ref=e41]:
                - img [ref=e45]
            - listitem [ref=e48]:
              - button "Guidance Center" [ref=e50] [cursor=pointer]:
                - generic [ref=e51]:
                  - img [ref=e55]
                  - tooltip "Guidance Center"
            - listitem [ref=e58]:
              - button "Salesforce Help" [ref=e61] [cursor=pointer]:
                - generic [ref=e62]:
                  - img [ref=e66]
                  - tooltip "Salesforce Help"
            - listitem [ref=e69]:
              - button "Setup" [ref=e75] [cursor=pointer]:
                - generic [ref=e76]:
                  - img [ref=e80]
                  - tooltip "Setup"
            - listitem [ref=e83]:
              - button "Notifications" [ref=e86] [cursor=pointer]:
                - generic [ref=e87]:
                  - img [ref=e92]
                  - tooltip "Notifications"
            - listitem [ref=e96]:
              - button "View profile" [ref=e99] [cursor=pointer]:
                - generic [ref=e100]:
                  - tooltip "View profile"
    - generic [ref=e104]:
      - generic [ref=e107]:
        - generic [ref=e109]:
          - navigation "App" [ref=e110]:
            - button "App Launcher" [ref=e112] [cursor=pointer]:
              - generic [ref=e123]: App Launcher
          - heading "Sales" [level=1] [ref=e124]:
            - generic "Sales" [ref=e125]
        - navigation "Global" [ref=e128]:
          - list [ref=e129]:
            - listitem [ref=e130] [cursor=pointer]:
              - link "Home" [ref=e131]:
                - /url: /lightning/page/home
                - generic [ref=e132]: Home
            - listitem [ref=e133]:
              - link "Opportunities" [ref=e134] [cursor=pointer]:
                - /url: /lightning/o/Opportunity/home
                - generic [ref=e135]: Opportunities
              - button "Opportunities List" [ref=e139] [cursor=pointer]:
                - img [ref=e143]
                - generic [ref=e146]: Opportunities List
            - listitem [ref=e147]:
              - link "Leads" [ref=e148] [cursor=pointer]:
                - /url: /lightning/o/Lead/home
                - generic [ref=e149]: Leads
              - button "Leads List" [ref=e153] [cursor=pointer]:
                - img [ref=e157]
                - generic [ref=e160]: Leads List
            - listitem [ref=e161]:
              - link "Tasks" [ref=e162] [cursor=pointer]:
                - /url: /lightning/o/Task/home
                - generic [ref=e163]: Tasks
              - button "Tasks List" [ref=e167] [cursor=pointer]:
                - img [ref=e171]
                - generic [ref=e174]: Tasks List
            - listitem [ref=e175]:
              - link "Files" [ref=e176] [cursor=pointer]:
                - /url: /lightning/o/ContentDocument/home
                - generic [ref=e177]: Files
              - button "Files List" [ref=e181] [cursor=pointer]:
                - img [ref=e185]
                - generic [ref=e188]: Files List
            - listitem [ref=e189]:
              - button "Show more navigation items" [ref=e191] [cursor=pointer]:
                - generic [ref=e192]: More
                - img [ref=e196]
                - generic [ref=e199]: Show more navigation items
            - listitem [ref=e200]:
              - button "Edit nav items" [ref=e202] [cursor=pointer]:
                - img [ref=e204]
                - generic [ref=e207]: Edit nav items
      - main [ref=e209]:
        - generic [ref=e217]:
          - heading "Home" [level=1] [ref=e218]
          - article [ref=e220]:
            - heading "Seller HomeGood evening, Dilip. Let's get selling!" [level=1] [ref=e221]
          - generic [ref=e222]:
            - article [ref=e225]:
              - heading "Close Deals" [level=2] [ref=e229]
              - generic [ref=e230]:
                - generic [ref=e231]: Opportunities owned by me and closing this quarter
                - generic [ref=e232]:
                  - generic [ref=e235]:
                    - img [ref=e237]
                    - generic [ref=e239]:
                      - generic [ref=e240]: ₹0
                      - generic [ref=e241]: Total Pipeline
                  - generic [ref=e243]:
                    - generic [ref=e249]: ₹0 Open
                    - generic [ref=e255]: ₹0 Won
                    - generic [ref=e261]: ₹0 Lost
              - button "View Opportunities (opens in new tab)" [ref=e263] [cursor=pointer]: View Opportunities
            - article [ref=e266]:
              - heading "Plan My Accounts" [level=2] [ref=e270]
              - generic [ref=e271]:
                - generic [ref=e272]: Accounts owned by me
                - generic [ref=e273]:
                  - generic [ref=e276]:
                    - img [ref=e278]
                    - generic [ref=e281]:
                      - generic [ref=e282]: 1.8K
                      - generic [ref=e283]: Accounts
                  - generic [ref=e285]:
                    - generic [ref=e291]: 0 Upcoming Activity
                    - generic [ref=e297]: 4 Past Activity
                    - generic [ref=e303]: 1.8K No Activity
              - button "View Accounts (opens in new tab)" [ref=e305] [cursor=pointer]: View Accounts
            - article [ref=e308]:
              - heading "Grow Relationships" [level=2] [ref=e312]
              - generic [ref=e313]:
                - generic [ref=e314]: Contacts owned by me and created in the last 90 days
                - generic [ref=e315]:
                  - generic [ref=e318]:
                    - img [ref=e320]
                    - generic [ref=e322]:
                      - generic [ref=e323]: "260"
                      - generic [ref=e324]: Contacts
                  - generic [ref=e326]:
                    - generic [ref=e332]: 0 Upcoming Activity
                    - generic [ref=e338]: 0 Past Activity
                    - generic [ref=e344]: 260 No Activity
              - button "View Contacts (opens in new tab)" [ref=e346] [cursor=pointer]: View Contacts
            - article [ref=e349]:
              - heading "Build Pipeline" [level=2] [ref=e353]
              - generic [ref=e354]:
                - generic [ref=e355]: Leads owned by me and created in the last 30 days
                - generic [ref=e356]:
                  - generic [ref=e359]:
                    - img [ref=e361]
                    - generic [ref=e363]:
                      - generic [ref=e364]: "459"
                      - generic [ref=e365]: Leads
                  - generic [ref=e367]:
                    - generic [ref=e373]: 0 Upcoming Activity
                    - generic [ref=e379]: 0 Past Activity
                    - generic [ref=e385]: 459 No Activity
              - button "View Leads (opens in new tab)" [ref=e387] [cursor=pointer]: View Leads
            - generic [ref=e390]:
              - article [ref=e393]:
                - generic [ref=e396]:
                  - heading "My Goals" [level=2] [ref=e397]:
                    - generic [ref=e398]: My Goals
                  - button "Edit my goals" [ref=e400] [cursor=pointer]:
                    - img [ref=e402]
                - generic [ref=e405]:
                  - generic [ref=e406]: Set personal weekly or monthly goals for emails, calls, and meetings.
                  - button "Set goals" [ref=e408] [cursor=pointer]
              - article [ref=e411]:
                - heading "Set Goals" [level=2] [ref=e415]:
                  - generic [ref=e416]: Set Goals
                - generic [ref=e417]:
                  - generic [ref=e418]:
                    - generic [ref=e419]: Forecast Commit
                    - generic [ref=e420]: If your Salesforce admin has added a quota, you see your progress against that quota compared to your commit, including adjustments.
                  - generic [ref=e421]:
                    - generic [ref=e425]:
                      - generic [ref=e426]: Meetings
                      - spinbutton "Meetings" [disabled] [ref=e428]
                    - generic [ref=e432]:
                      - generic [ref=e433]: Calls
                      - spinbutton "Calls" [disabled] [ref=e435]
                    - generic [ref=e439]:
                      - generic [ref=e440]: Emails
                      - spinbutton "Emails" [disabled] [ref=e442]
                    - generic [ref=e445]:
                      - generic [ref=e447]: Time Frame
                      - generic [ref=e451]:
                        - combobox "Time Frame" [disabled] [ref=e452]:
                          - generic [ref=e453]: Monthly
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - img
                      - status
                  - generic [ref=e454]:
                    - generic:
                      - button "Cancel" [disabled]
                    - generic:
                      - button "Save" [disabled]
            - article [ref=e457]:
              - heading "Today's Events" [level=2] [ref=e461]:
                - generic "Today's Events" [ref=e462]
              - generic [ref=e466]:
                - img [ref=e467]
                - generic [ref=e468]: Looks like you're free and clear the rest of the day.
              - button "View Calendar" [ref=e470] [cursor=pointer]
            - article [ref=e473]:
              - generic [ref=e474]:
                - heading "Today’s Tasks" [level=2] [ref=e477]:
                  - generic "Today’s Tasks" [ref=e478]
                - button "Select a view of your tasks" [ref=e481] [cursor=pointer]:
                  - img [ref=e483]
                  - generic [ref=e486]: Select a view of your tasks
              - generic [ref=e490]:
                - img [ref=e491]
                - generic [ref=e492]: Nothing due today. Be a go-getter, and check back soon.
              - button "View All Tasks" [ref=e494] [cursor=pointer]: View All
            - article [ref=e497]:
              - heading "Recent Records" [level=2] [ref=e501]:
                - generic "Recent Records" [ref=e502]
              - list [ref=e504]:
                - listitem [ref=e505]:
                  - generic [ref=e506]:
                    - img [ref=e510]
                    - link "[Edit] Test_Company_yTpm" [ref=e513] [cursor=pointer]:
                      - /url: /lightning/r/006dN00000EVqIPQA1/view
                - listitem [ref=e514]:
                  - generic [ref=e515]:
                    - img [ref=e519]
                    - link "Test_Lead_3fRX Test_Last_Name_paVF" [ref=e522] [cursor=pointer]:
                      - /url: /lightning/r/003dN00000T5RN4QAN/view
                - listitem [ref=e523]:
                  - generic [ref=e524]:
                    - img [ref=e528]
                    - link "Rajendran" [ref=e531] [cursor=pointer]:
                      - /url: /lightning/r/0PKdN000000RGYXWA4/view
                - listitem [ref=e532]:
                  - generic [ref=e533]:
                    - img [ref=e537]
                    - link "Ram" [ref=e540] [cursor=pointer]:
                      - /url: /lightning/r/00QdN00000Fkx1FUAR/view
                - listitem [ref=e541]:
                  - generic [ref=e542]:
                    - img [ref=e546]
                    - link "TestLeaf Automation" [ref=e549] [cursor=pointer]:
                      - /url: /lightning/r/001dN00000x77pIQAQ/view
              - button "View All Recent Records" [ref=e551] [cursor=pointer]: View All
            - article [ref=e554]:
              - heading "Salesblazer" [level=2] [ref=e558]
              - generic [ref=e559]:
                - heading "How Salesforce Migrated 30,000+ Sellers to Spiff, a Single Comp Management Tool (Link opens in new window)" [level=3] [ref=e560]:
                  - link "How Salesforce Migrated 30,000+ Sellers to Spiff, a Single Comp Management Tool (Link opens in new window)" [ref=e563] [cursor=pointer]:
                    - /url: /HelpAndTrainingDoor?version=2&resource=https%3A%2F%2Fwww.salesforce.com%2Fblog%2Fsales%2Fsalesforce-spiff-migration%2F
                    - generic [ref=e565]:
                      - text: How Salesforce Migrated 30,000+ Sellers to Spiff, a Single Comp Management Tool
                      - generic [ref=e567]:
                        - img [ref=e569]
                        - generic [ref=e572]: (Link opens in new window)
                - generic [ref=e573]: A methodical, six-step approach with broad buy-in and phased rollout ensured success.
                - paragraph [ref=e574]: 9 minute read
              - button "Join the Community (Link opens in new window)" [ref=e576] [cursor=pointer]:
                - text: Join the Community
                - generic [ref=e578]:
                  - img [ref=e580]
                  - generic [ref=e583]: (Link opens in new window)
    - generic:
      - contentinfo "Utility Bar":
        - list [ref=e586]:
          - listitem [ref=e587]:
            - button "To Do List" [ref=e590] [cursor=pointer]:
              - img [ref=e594]
              - generic [ref=e597]: To Do List
  - generic:
    - status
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
> 50  |         await this.accountsTab.click();
      |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  74  |         await this.salutationDropDown.click();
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