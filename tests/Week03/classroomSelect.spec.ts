import test , {chromium} from '@playwright/test'

test('Select Drop Down From Index', async({page})=>{

    await page.goto("https://www.telerik.com/contact")
    await page.selectOption("[id='Dropdown-1']",{label:"Product questions"})
    await page.waitForTimeout(5000)

    await page.selectOption("[id='Dropdown-2']",{index:2})
    await page.waitForTimeout(5000)


     const value = await page.locator("[id='Country-1']>option",{})
    const count = await value.count()
    console.log("Total element in dropdown is" ,  count)
     
    await page.selectOption("[id='Country-1']",{value:"United States" })
    await page.waitForTimeout(5000)

   

})