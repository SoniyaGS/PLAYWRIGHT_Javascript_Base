
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/Test_Data/LoginEntries_Demoweb_Data.json");
const users = JSON.parse(objects);

for (const [i, record] of users.entries()) {
  test(`DemoWeb @Smoke: ${record.test_case ?? record.name ?? 'case_' + (i + 1)}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

    await page.goto("https://https://demowebshop.tricentis.com");
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByPlaceholder("Email").fill(record.name);
    await page.getByPlaceholder("Password").fill(record.password);
    await page.getByRole("button", { name: "Login" }).click();
    let msg;
    if ("Log out" == record.exp_result) {
      
      msg = page.locator("//a[normalize-space()='Log out']");
      await expect(msg).toHaveText(record.exp_result);
      //logout
      await page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']").click();
      await page.getByRole("menuitem", { name: "Logout" }).click();
      await page.waitForLoadState();

    }
    else if('The credentials provided are incorrect' == record.exp_result)
      {
        //msg = page.locator("//span[text()='Required']");
        msg = page.getByText('The credentials provided are incorrect')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {
      
      msg = await page.getByText('No customer account found')
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}