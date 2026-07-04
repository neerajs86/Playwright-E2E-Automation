import {test as base, expect} from "@playwright/test"
import { APP_URL } from "../constants/url";

//Extend the base test and add new property
type hooksFixture = {
    loginSetUp : string
}

export const test = base.extend<hooksFixture>({
    loginSetUp : async({page}, use) => {
    const loginSetUp = "Login fixture";
    //Login steps
    await page.goto(APP_URL.BASE_PAGE);
    //Enter email
    await page.getByLabel("username").fill("dilipkumar.rajendran@testleaf.com");
    //Enter password
    await page.getByLabel("password").fill("TestLeaf@2025");
    //Click Login button
    await page.locator("[value='Log In']").click();
    await page.waitForURL(APP_URL.HOME_PAGE);
    //Calling the test and passing the fixture value to the test
    await use(loginSetUp);

    //Verify Title and Url
/*    const title = await page.title();
    console.log("Page Title : " + title);
    expect.soft(title).toContain("Home");
    const url = page.url();
    console.log("Page Url : " + url);
    expect.soft(url).toContain(APP_URL.HOME_PAGE);*/
    }
});