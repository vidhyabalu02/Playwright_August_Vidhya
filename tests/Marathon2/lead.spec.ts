import test, { chromium, expect } from '@playwright/test'

test(' Verify the lead details and delete it ', async ({ page }) => {

    await page.goto("https://login.salesforce.com/")
    await page.getByLabel('Username').fill('missvidhya2012@testleaf.com')
    await page.getByLabel('Password').fill('Playwright@2025')
    await page.locator('#Login').click()
    await page.waitForTimeout(6000)
    await page.locator("button:has-text('App Launcher')").click()
    await page.waitForTimeout(3000)
    //await page.getByText('View All').click()
    //await page.waitForTimeout(2000)
    await page.getByPlaceholder('Search apps and items...').fill("Leads")
    //await page.locator("(//span/p[@class='slds-truncate']/b)[1]").click()
    await page.locator("//p[normalize-space(.)='Leads']").click()
    await page.waitForTimeout(2000)
    //await page.locator("//button[text()='List View']").click()
     await page.waitForTimeout(2000)
    const searchbox = page.getByPlaceholder('Search this list...')
    await searchbox.fill("Balasubramanian_del")
    await searchbox.press('Enter')
    await page.waitForTimeout(2000)
    const name = await page.locator("//table[@aria-label='Recently Viewed']//tr[1]/th/span//span").textContent()
    console.log("Leadame is ", name)
    expect(name).toBe("VidhyaB Balasubramanian_del");

    await page.locator("//table//tr[1]//lightning-primitive-icon//*[name()='svg']").last().click()
    await page.locator("//a[@title='Delete']").click()
    await page.locator("//button[@title='Delete']").click()
    await expect(page.locator("//div/h3[text()='Nothing to see here']")).toBeVisible();

 
    
})
