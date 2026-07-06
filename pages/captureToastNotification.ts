import { Page, Locator, expect } from "@playwright/test";

export class ToastNotifications {

  readonly page : Page;
  readonly toastText : Locator;
  readonly closeToastButton : Locator;

  constructor(page : Page) {
    this.page = page;
    this.toastText = page.locator("[data-aura-class='forceActionsText']");
    this.closeToastButton = page.locator("[aria-label='Close']");
  }

  async captureToastNotification(verifyText : string) {
    // Wait for the toast to appear or timeout, then extract text
    await Promise.race([
    this.toastText.waitFor({ state: 'visible' }),
    this.page.waitForTimeout(5000) // Fallback timeout to avoid test hanging
    ]);
        const toastNotificationText = await this.toastText.innerText();
        console.log('Toast Message:', toastNotificationText);
        //Verify Lead Name in Toast message
        expect(toastNotificationText).toContain(verifyText);
        //Close Toast Notification
        await this.closeToastButton.click();
  }
}
