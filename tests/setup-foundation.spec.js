
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test('foundation files are present', async () => {
  const requiredFiles = [
    'pages/BasePage.js',
    'pages/LoginPage.js',
    'pages/RegistrationPage.js',
    'fixtures/testFixture.js',
    'utils/testData.js',
    'test-data/accounts.js'
  ];

  for (const relativePath of requiredFiles) {
    expect(
      fs.existsSync(path.resolve(relativePath)),
      `Missing foundation file: ${relativePath}`
    ).toBeTruthy();
  }
});
