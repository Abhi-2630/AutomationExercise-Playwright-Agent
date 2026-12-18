import { test, expect } from '../fixtures/testFixture.js';

test.describe('Home and Global Navigation', () => {
  test('AE-HOME-01 - verify home page and primary navigation', async ({ page, header }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveTitle(/Automation Exercise/);
    await expect(header.products).toBeVisible();
    await expect(header.cart).toBeVisible();
    await expect(header.login).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Category', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brands', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Features Items', exact: true })).toBeVisible();
  });

  test('AE-HOME-03 - filter products by category and brand', async ({ page, header }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const womenCategory = page.locator('#accordian a[href="#Women"]');
    await womenCategory.click();
    const dressLink = page.locator('#Women').getByRole('link', { name: 'Dress', exact: true });
    await expect(dressLink).toBeVisible();
    await dressLink.click();
    await expect(page).toHaveURL(/\/category_products\/1$/);

    await page.locator('.brands-name').getByRole('link', { name: /Polo/ }).click();
    await expect(page).toHaveURL(/\/brand_products\/Polo$/);
  });

  test('AE-HOME-04 - submit valid subscription email', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const email = 'subscription_' + Date.now() + '@example.com';

    await page.getByPlaceholder('Your email address').fill(email);
    await page.locator('#subscribe').click();
    await expect(page.getByText('You have been successfully subscribed!', { exact: false })).toBeVisible();
  });

  test('AE-HOME-05 - reject malformed subscription email', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await page.getByPlaceholder('Your email address').fill('invalid-email');
    await page.locator('#subscribe').click();
    await expect(page).toHaveURL(/\/$/);
  });
});
