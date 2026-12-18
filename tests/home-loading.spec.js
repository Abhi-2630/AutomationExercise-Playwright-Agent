import { test, expect } from '@playwright/test';

test.describe('Home Page and UI', () => {
  test('Validate Home page loading', async ({ page }) => {
    test.setTimeout(60_000);

    // 1. Open the Home page.
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveTitle('Automation Exercise');
    await expect(page).toHaveURL(/\/$/);

    const header = page.locator('header');
    await expect(header.locator('img[alt="Website for automation practice"]')).toBeVisible();
    await expect(header.getByRole('link', { name: /Home/ })).toBeVisible();
    await expect(header.getByRole('link', { name: /Products/ })).toBeVisible();
    await expect(header.getByRole('link', { name: /Cart/ })).toBeVisible();
    await expect(header.getByRole('link', { name: /Signup \/ Login/ })).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Category', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brands', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Features Items', exact: true })).toBeVisible();

    await page.getByRole('heading', { name: 'Subscription', exact: true }).scrollIntoViewIfNeeded();
    await expect(page.getByRole('heading', { name: 'Subscription', exact: true })).toBeVisible();
    await expect(page.getByText(/Copyright © 2021 All rights reserved/)).toBeVisible();

    // 2. Scroll through the page and resize to desktop, tablet, and mobile widths.
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await expect(header).toBeVisible();
      await expect(header.getByRole('link', { name: /Products/ })).toBeVisible();

      await page.getByRole('heading', { name: 'Features Items', exact: true }).scrollIntoViewIfNeeded();
      await expect(page.getByRole('heading', { name: 'Features Items', exact: true })).toBeVisible();

      await page.getByRole('heading', { name: 'Subscription', exact: true }).scrollIntoViewIfNeeded();
      await expect(page.getByPlaceholder('Your email address')).toBeVisible();
    }

        // 3. Validate carousel controls and scroll-to-top control.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('#slider-carousel').scrollIntoViewIfNeeded();

    const carousel = page.locator('#slider-carousel');
    await expect(carousel).toBeVisible();

    const activeSlideIndex = () => carousel.locator('.item')
      .evaluateAll(items => items.findIndex(item => item.classList.contains('active')));
    const initialSlideIndex = await activeSlideIndex();
    await carousel.locator('a.right.control-carousel[data-slide="next"]').click();

    await expect.poll(async () => {
      return await activeSlideIndex();
    }).not.toBe(initialSlideIndex);

    await page.locator('a[href="#top"]').evaluate(el => el.click());
    await expect(header).toBeVisible();
  });
});


