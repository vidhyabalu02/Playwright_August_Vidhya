import test, {chromium} from '@playwright/test'

test.only("Handle alert once", async({page})=>{

page.once('dialog',alertType=>{
const type = alertType.type()  //Type is alert (simple)
const message = alertType.message()
console.log(`The type is ${type}`)
alertType.accept()

})

await page.goto("https://www.leafground.com/alert.xhtml")
await page.locator("//span[text()='Show']").first().click()  //page.once handle only once
await page.locator("//span[text()='Show']").nth(1).click()  // this will auto dismiss by playwright


})

test("Handle Multiple Alerts",async({page})=>{

   
        page.once('dialog',alertType=>{
        const type = alertType.type()
        console.log(`The type is ${type}`)
        const message = alertType.message()
        console.log(message)
        if(type==='confirm') {
           // alertType.dismiss()
           alertType.accept()  //type is confirm
        } else {
            alertType.dismiss()
            //alertType.dismiss()
        } 
    
        })

    await page.goto("https://www.leafground.com/alert.xhtml")
        await page.locator("//span[text()='Show']").nth(1).click()


})

test("Handle prompt alert",    async({page})=> {

page.on('dialog',alertType=>{

    const type= alertType.type()  //here type is prompt
    const message = alertType.message()
    console.log(type)
    console.log(message)
    alertType.accept("Vidhya")

})

   await page.goto("https://www.leafground.com/alert.xhtml")
        await page.locator("//span[text()='Show']").nth(4).click()
        await page.waitForTimeout(2000)


})