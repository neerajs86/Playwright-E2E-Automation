import { Page } from "@playwright/test";

//Fix app load issue if it doesn't work in normal due to slowness
export async function fixAppLaunchLoadIssue(page : Page) {
    const spinnerL = page.locator("[class='slds-spinner_container']");
    while(await spinnerL.isVisible()) {
    // Reload and wait for network activity to settle
    await page.reload();
    //Click App Launcher icon
    await page.getByTitle("App Launcher").click();
    //Click View All Applications link
    await page.getByLabel("View All Applications").click();
    }
}

//Function to get Random String
export function generateRandomString(length : number) : string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        // Get a random index from the character pool
        const randomIndex = Math.floor(Math.random() * chars.length);
        result += chars.charAt(randomIndex);
    }
    return result;
}

