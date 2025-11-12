import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/');
  await page.locator('.commonModal__close').click();
  await expect(page.getByRole('link', { name: 'Flights', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Flights', exact: true }).click();
  await page.getByRole('textbox', { name: 'From DEL, Delhi Airport India' }).click();
  await page.getByRole('textbox', { name: 'From', exact: true }).fill('blr');
  await page.getByText('Bengaluru International Airport', { exact: true }).click();
  await page.getByRole('textbox', { name: 'To BLR, Bengaluru' }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).fill('Del');
  await page.getByRole('option', { name: 'icon New Delhi DEL Indira' }).click();
  await page.getByText('Search').click();
});