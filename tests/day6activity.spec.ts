import {test,expect} from "@playwright/test";

test("dropdown-Create lead",async({page})=>{
    await page.goto("http://leaftaps.com/opentaps/")
    await page.locator('#username').fill("democsr")
    await page.locator('#password').fill('crmsfa')
    await page.locator('.decorativeSubmit').click()

    //page 2
    await page.locator('.crmsfa').click()
    await page.locator("//input[@name='USERNAME']").first().fill('democsr')
    await page.locator("//input[@name='PASSWORD']").first().fill('crmsfa')
    await page.locator('.loginButton').click()

    //after login lead page
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('link',{name:'Create Lead'}).click()

    //inside lead page
    await page.locator('#createLeadForm_companyName').fill("test ltd")
    await page.locator('#createLeadForm_firstName').fill("Dhinakar")
    await page.locator('#createLeadForm_lastName').fill("Stephen")


    // dropdown  selection

    //byindex
    await page.selectOption('#createLeadForm_dataSourceId',{ index: 1 })

    //byVisibleText
    await page.selectOption('#createLeadForm_industryEnumId', { label: 'Aerospace' })

    //byValue
    await page.selectOption('#createLeadForm_ownershipEnumId', { value: 'OWN_PARTNERSHIP' })

    //







})