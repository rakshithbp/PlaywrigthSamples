import {test as setup,expect} from '@playwright/test'
import { STORAGE_STATE } from './playwright.config'

setup('Do Login', async({page})=>{
    await page.goto('https://wwww.demoblaze.com/')
    await page.getByRole('link',{name:'Log in'}).click()
    await page.waitForLoadState()
    await page.locator('#loginusername').fill('rakshithbp')
    await page.locator('#loginpassword').fill('rakshithbp')
    await page.getByRole('button',{name:'Log in'}).click()
    await expect(page.getByRole('link',{name:'Welcome'})).toBeVisible()
    await page.context().storageState({path:STORAGE_STATE})
})