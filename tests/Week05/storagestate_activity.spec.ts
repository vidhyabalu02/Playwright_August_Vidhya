import test ,{chromium} from '@playwright/test'

test.only("store the Login credentials",async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('#username').fill("Demosalesmanager")
    await page.locator('#password').fill("crmsfa")
    await page.locator('.decorativeSubmit').click()
    await page.waitForTimeout(1000)
    await page.locator("//a[contains(text(),'CRM/SFA')]").click()
    await page.waitForTimeout(1000)
    await page.context().storageState({path:"utils/LoginDetails.json"})


})

