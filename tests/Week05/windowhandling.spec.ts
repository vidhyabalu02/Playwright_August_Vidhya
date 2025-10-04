import test , {chromium} from '@playwright/test'

test.only("Handling frames", async({page,context})=>{

await page.goto("https://www.leafground.com/window.xhtml")



const createPromise = context.waitForEvent('page')
const open = await page.locator("//span[text()='Open']")
open.click()
const childpage = await createPromise
await page.waitForTimeout(5000)
console.log(await childpage.title())
await childpage.close()





})