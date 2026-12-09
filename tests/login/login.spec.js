import { test, expect } from '../../fixtures/testFixture.js';
import { uniqueRegistration } from '../../utils/testData.js';
import { invalidCredentials } from '../../test-data/accounts.js';

test.describe('Login', () => {
  test('AE-AUTH-05 - login successfully with valid credentials', async ({ page, header, login, registration }) => {
    const account = uniqueRegistration('login');

    await login.open();
    await login.beginSignup(account.name, account.email);
    await registration.create(account);
    await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

    await header.logout.click();
    await login.open();
    await login.login(account.email, account.password);

    await expect(page.getByText('Logged in as ' + account.name, { exact: false })).toBeVisible();
    await expect(header.logout).toBeVisible();
    await header.deleteAccount.click();
  });

  test('AE-AUTH-06 - reject invalid login credentials', async ({ page, login }) => {
    await login.open();
    await login.login(invalidCredentials.email, invalidCredentials.password);

    await expect(login.loginError).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('AE-AUTH-07 - logout and return to login state', async ({ page, header, login, registration }) => {
    const account = uniqueRegistration('logout');

    await login.open();
    await login.beginSignup(account.name, account.email);
    await registration.create(account);
    await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

    await header.logout.click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(login.loginButton).toBeVisible();
    await expect(header.login).toBeVisible();
  });

  test('AE-AUTH-08 - delete account successfully', async ({ page, header, login, registration }) => {
    const account = uniqueRegistration('delete');

    await login.open();
    await login.beginSignup(account.name, account.email);
    await registration.create(account);
    await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

    await header.deleteAccount.click();
    await expect(page.getByText('Account Deleted!', { exact: false })).toBeVisible();
  });
});
