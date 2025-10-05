import { test,devices } from "@playwright/test";

test.use({ // test annotation
    ...devices[`iPad (gen 11)`] //spread syntaxt is used to merge/concat 2 array data
})

test(`Emulate the device`, async ({page}) => {
    
    await page.goto(`https://www.amazon.in/`)
    await page.waitForTimeout(3000)
})