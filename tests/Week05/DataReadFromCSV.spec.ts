import test , {chromium} from '@playwright/test'
import {parse} from 'csv-parse/sync'
import fs from 'fs'
import path, { dirname } from 'path'

const readData = parse(fs.readFileSync(path.join(__dirname,"../../utils/data.csv")),
{columns:true,
    skip_empty_lines:true})
//TCID,TCName,TcPwds

for (let csv of readData) {
    test(`Login with ${csv.TCID}`,async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('#username').fill(csv.TCName)
    await page.locator('#password').fill(csv.TcPwd)
    await page.locator('.decorativeSubmit').click()
    await page.waitForTimeout(1000)
    // await page.locator("//a[contains(text(),'CRM/SFA')]").click()
    // await page.waitForTimeout(1000)
    
    })
}

test('Run test using the array index',async({page})=>{
    console.log(`Test case id ${readData[1].TCID}`)
    await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('#username').fill(readData[1].TCName)
    await page.locator('#password').fill(readData[1].TcPwd)
    await page.locator('.decorativeSubmit').click()
    await page.waitForTimeout(1000)


})




