import { test, expect } from '../../fixtures/testFixture.js';
import { uniqueRegistration } from '../../utils/testData.js';

test.describe('Registration', () => {
  test('AE-AUTH-01 - register a unique account and delete it', async ({ page, header, login, registration }) => {
    const account = uniqueRegistration('register');

    await test.step('Open signup and submit initial registration data', async () => {
      await login.open();
      await login.beginSignup(account.name, account.email);
      await expect(page).toHaveURL(/\/signup$/);
      await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
    });

    await test.step('Create the account', async () => {
      await page.getByRole('radio', { name: 'Mr.' }).check();
      await registration.create(account);
      await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
    });

    await test.step('Continue and delete disposable account', async () => {
      await page.getByRole('link', { name: 'Continue' }).click();
      await expect(page.getByText('Logged in as ' + account.name, { exact: false })).toBeVisible();
      await header.deleteAccount.click();
      await expect(page.getByText('Account Deleted!', { exact: false })).toBeVisible();
    });
  });

  test('AE-AUTH-02 - reject duplicate registration email', async ({ page, login, registration }) => {
    const account = uniqueRegistration('duplicate');

    await login.open();
    await login.beginSignup(account.name, account.email);
    await registration.create(account);
    await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();

    await page.getByRole('link', { name: 'Continue' }).click();
    await page.locator('header').getByRole('link', { name: /Logout/ }).click();
    await login.open();
    await login.beginSignup('Duplicate User', account.email);
    await expect(login.signupError).toBeVisible();
  });

  //test('AE-AUTH-03 - validate initial signup fields', async ({ page, login }) => {
   // await login.open();

   // await login.signupButton.click();
   // await expect(page).toHaveURL(/\/login$/);

    //await login.beginSignup('QA User', 'invalid-email');
    //await expect(page).toHaveURL(/\/login$/);
  //});//


test('AE-AUTH-03 - validate initial signup fields', async ({ page, login }) => {
  await login.open();

  // Verify required signup fields
  await expect(login.signupName).toHaveAttribute('required', '');
  await expect(login.signupEmail).toHaveAttribute('required', '');

  // Verify email field validation
  await login.signupName.fill('QA User');
  await login.signupEmail.fill('invalid-email');

  const isEmailInvalid = await login.signupEmail.evaluate(
    (input) => !input.checkValidity()
  );

  expect(isEmailInvalid).toBe(true);
});


  test('AE-AUTH-04 - validate required account fields', async ({ page, login, registration }) => {
    const account = uniqueRegistration('required');

    await login.open();
    await login.beginSignup(account.name, account.email);
    await expect(registration.createAccount).toBeVisible();

    await registration.createAccount.click();
    await expect(page).toHaveURL(/\/signup$/);
    await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
  });
});
