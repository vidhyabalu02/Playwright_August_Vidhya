import test, {chromium} from '@playwright/test'
import { channel } from 'diagnostics_channel'

test('Login to Salesforce', async()=>{

    const browser = await chromium.launch({headless:false , channel: 'chrome'})
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.locator('#username').fill('dilip@testleaf.com')
    await page.locator('[name=pw]').fill('Leaf@2025')
    await page.locator('#Login').click()

    //await page.waitForTimeout(5000)
    const title = await page.title()
    console.log(`Page Title is ${title}`)


})


// Classroom:
// Launch browser
// Load the url :https://login.salesforce.com/?locale=in
// Username: dilip@testleaf.com
// Password: Leaf@2025
// click on Login 
// Get Title page 