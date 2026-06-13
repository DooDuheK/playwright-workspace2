import {test} from "@playwright/test";

test("title testing of websites",async({page})=>{

    await page.goto("https://www.redbus.in")
    const pageTitle = await page.title()
    console.log("the title of the page is",pageTitle)
    

})