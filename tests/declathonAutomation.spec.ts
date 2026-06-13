import {test,expect} from "@playwright/test"

test("declathon site Automation",async({page})=>{

    await page.goto("https://www.decathlon.in/")
    await page.locator("//input[@type='search']").click()
    await page.locator("//input[@type='search']").fill("Shoes")

    await page.waitForTimeout(5000)
    

})
