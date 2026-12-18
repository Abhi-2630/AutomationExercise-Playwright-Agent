import { test, expect } from '@playwright/test';

test.describe('Test Cases and API modules', () => {
  test('AE-MODULE-01 - verify Test Cases module', async ({ page }) => {
    await page.goto('/test_cases', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Test Cases/);
    await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();
  });

  test('AE-MODULE-02 - verify API Testing module', async ({ page }) => {
    await page.goto('/api_list', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/API Testing/);
    //await expect(page.getByText('API List for practice', { exact: false })).toBeVisible();
    await expect(page.getByText(/APIs? List for practice/)).toBeVisible();
  });

  test('AE-MODULE-03 - verify external Video Tutorials link', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const link = page.locator('header').getByRole('link', { name: /Video Tutorials/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', 'https://www.youtube.com/c/AutomationExercise');
  });
});
