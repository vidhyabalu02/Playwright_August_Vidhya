import test from '@playwright/test'
import loginValue from "../../utils/Login.json"

for(let value of loginValue) {

test(`Logn using the ${value.TCID}`,async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('#username').fill(value.TCName)
    await page.locator('#password').fill(value.TcPwd)
    await page.locator('.decorativeSubmit').click()
    await page.waitForTimeout(1000)



})


}