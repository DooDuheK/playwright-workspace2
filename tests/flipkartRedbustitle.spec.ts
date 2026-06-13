import test, {chromium, firefox} from "@playwright/test";

test('title testing of websites',async({page})=>{

    await page.goto("https://www.redbus.in")
    // const pageTitle = await page.title()
    // console.log("the title of the page is",pageTitle)
    

})
// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });



 //To launch Red Bus in Edge
 test("Launching Red Bus using edge browser",async() => {
    const browser = await chromium.launch({channel: 'msedge',headless: false})
    //creating new browser context
    const context = await browser.newContext()
    //create a new page
    const page = await context.newPage()
    //Launch the Red Bus URL
    await page.goto("https://www.redbus.in")
    //get the page title
    const titleOfPage = await page.title()
    //get the page URL
    const pageUrl = await page.url()
    //Print the page title
    console.log("The title of page is "+titleOfPage)
    //print the page URL
    console.log("THe URL of page is "+pageUrl)
});
