import {test,expect} from '@playwright/test'

test('Sample Locator test', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
await expect(page).toHaveTitle('Automation Testing Practice')
await page.getByRole('link',{name:'PlaywrightPractice'}).click()
await page.locator('#username').fill('Test User')

const inputTxt=await page.locator('#username').inputValue()
console.log(inputTxt)
expect (inputTxt).toEqual('Test User')

await page.getByRole('button',{name:'START'}).click()
const btntext=page.getByRole('button',{name:'STOP'}).textContent()
console.log(btntext)
expect (btntext).toEqual('STOP')
})