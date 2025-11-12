import {test,expect} from '@playwright/test'

test.describe('User Management',()=>{
    test.beforeEach(async({page})=>{
        page.goto('https://www.demoblaze.com/')
    })
    test('Verify auto Login',async({page})=>{
        await page.waitForTimeout(3000)
        await expect(page.getByRole('link',{name:'Welcome'})).toBeVisible()
        await page.waitForTimeout(3000)
    })
})