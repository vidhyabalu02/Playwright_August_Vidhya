import test ,{chromium} from '@playwright/test'

test.use({storageState:"utils/LoginDetails.json"})
test("Use the stoage space and naviagte on contact page",async({page})=>{

    
    await page.goto("http://leaftaps.com/crmsfa")
    await page.waitForTimeout(5000)
    await page.locator("//a[text()='Contacts']").click()
    await page.waitForTimeout(3000)
    //Create Contact
      await page.locator("//a[text()='Create Contact']").click()
    await page.waitForTimeout(2000)


})

test.use({storageState:"utils/LoginDetails.json"})
test("Use the stoage space and naviagte on Lead page",async({page})=>{
    await page.goto("http://leaftaps.com/crmsfa")
    await page.waitForTimeout(5000)
    await page.locator("//a[text()='Leads']").click()
    await page.waitForTimeout(3000)
    //Create Contact
      await page.locator("//a[text()='Create Lead']").click()
    await page.waitForTimeout(2000)

})