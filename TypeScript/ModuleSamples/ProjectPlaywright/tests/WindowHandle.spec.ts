import {test,expect} from '@playwright/test'

test.describe('Window Sample',()=>{
    test.beforeEach(async({page})=>{
        await page.goto('http://demoqa.com/browser-windows')
    }
    )
test('test new Window',async({page})=>{

    // const[newWindow] = await Promise.all([
    //     page.waitForEvent('popup'),
    //     await page.locator('#tabButton').click()
    // ])
    // await newWindow.waitForLoadState('load')
    // expect (newWindow.url()).toContain('sample')
    // await expect(newWindow.getByRole('heading',{name:'This is a sample page'})).toBeVisible()

    const popupPromise = page.waitForEvent('popup')
    await page.getByText('New Window').first().click()
    const popupWin = await popupPromise
    expect(popupWin.url()).toContain('sample')
    await expect(popupWin.getByRole('heading',{name : 'This is a sample page'})).toBeVisible()
}

)
})