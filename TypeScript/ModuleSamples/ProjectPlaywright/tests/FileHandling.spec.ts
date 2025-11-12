import {test,expect} from '@playwright/test'

test.describe('File Handling',()=>{
    test.beforeEach(async({page})=>{
        await page.goto("http://uitestingplayground.com/ajax")
    }
    )
    test('Take Screenshot',async({page})=>{
        await page.screenshot({path: './screenshots/screenshot.png'})
    })
    test('File Upload',async({page})=>{
     const fileChooser=page.waitForEvent('filechooser')
     await page.locator('#file-upload').click()
     const fileChose = await fileChooser
     await fileChose.setFiles('./screenshots/screenshot.png')
     await page.locator('#file-submit').click()
     await page.waitForTimeout(3000)
    }
    )
})