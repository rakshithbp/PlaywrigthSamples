import {chromium,test} from '@playwright/test'
test('open multiple text',async()=>
{
    const browser=await chromium.launch({
        headless:false
    })
    const contextone = await browser.newContext()
    const pageOne= await contextone.newPage()
    pageOne.setViewportSize({width:1000,height:700})
    await pageOne.goto('https://testautomationpractice.blogspot.com/')
    await pageOne.waitForTimeout(2000)
    contextone.close()

    const contexttwo = await browser.newContext()
    const pageTwo= await contexttwo.newPage()
    pageTwo.setViewportSize({width:900,height:600})
    await pageTwo.goto('https://playwright.dev/')
    await pageTwo.waitForTimeout(2000)




})