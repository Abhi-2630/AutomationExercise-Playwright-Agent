import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test('foundation files are present', async ({ page }) => {
  await page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Automation Exercise/);

  for (const relativePath of [
    'pages/BasePage.js',
    'pages/LoginPage.js',
    'pages/RegistrationPage.js',
    'fixtures/testFixture.js',
    'utils/testData.js',
    'test-data/accounts.js'
  ]) {
    expect(fs.existsSync(path.resolve(relativePath))).toBeTruthy();
  }
});
