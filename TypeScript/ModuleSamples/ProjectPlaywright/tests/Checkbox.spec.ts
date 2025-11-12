import {test,expect} from '@playwright/test'

test.describe('Checbox test',()=>{
    test.beforeEach(async({page})=>{
        await page.goto('https://testautomationpractice.blogspot.com/')
    })

    test('Checkbox action and verify',async({page})=>
    {
        await page.getByRole('checkbox',{name:'Sunday'}).check()
        const monday = page.getByRole('checkbox',{name:'Monday'})
        await monday.check()
        await page.getByRole('checkbox',{name:'Tuesday'}).check()
        expect (monday).toBeChecked()
        monday.uncheck()
        expect (monday).not.toBeChecked()

    })
    test('test radio button',async({page})=>{
        const radiobtn=page.getByLabel('Male',{exact:true})
        await expect(radiobtn).not.toBeChecked()
        await radiobtn.check()
    })
    test('handle dropdown',async({page})=>{
        await page.selectOption('#country',{index:5}).then((dropdownValue)=>
        {
            expect(dropdownValue).toContain('australia1')
        }
        )
        await page.locator("#animals").scrollIntoViewIfNeeded()
        await page.selectOption('#animals',[
            {label:'Cat'},{index:8},{ value:'elephant'}
        ])
        // await page.locator('//option[text()="Elephant"]').scrollIntoViewIfNeeded()
        // await page.locator('//option[text()="Elephant"]').click()
        // await page.selectOption('#animals',{ value:'elephant'})
    })
})