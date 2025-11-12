import {test,expect} from '@playwright/test'
test.describe('test on assertion',()=>
{
    test.beforeEach(async(page)=>
    {
        await.page.goto("https://automation");
    })

    test('Generic Assertion test',async({page}) =>
    {
        const value=10
        expect(value).toBeGreaterThan(5)
    })
    test('Sample Page assertion',async({page})=>
    {
        expect(page).toHaveURL("https://www.example.com/")
        expect(page).toHaveTitle("Example Domain")
        expect(page).not.toHaveTitle('Example Domain page')
        const pageheading=page.locator('h1')
        await expect(pageheading).toContainText('Example Domain')
    })
})