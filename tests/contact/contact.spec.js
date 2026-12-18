import { test, expect } from '../../fixtures/testFixture.js';
import path from 'node:path';

test.describe('Contact Us', () => {
  test('AE-CONTACT-01 - submit contact form successfully', async ({ page, contact }) => {
    await contact.open();

    await expect(contact.name).toBeVisible();
    await expect(contact.email).toBeVisible();
    await expect(contact.subject).toBeVisible();
    await expect(contact.message).toBeVisible();

    await contact.name.fill('QA Automation');
    await contact.email.fill('qa.contact@example.com');
    await contact.subject.fill('Automation feedback');
    await contact.message.fill('This is a test message submitted by Playwright.');

    const filePath = path.resolve('test-data/accounts.js');
    await page.locator('input[type="file"]').setInputFiles(filePath);

    page.once('dialog', async dialog => {
      console.log('Confirmation dialog:', dialog.message());
      await dialog.accept();
    });

    await contact.submit.click();
    await expect(contact.success).toBeVisible();
  });

  test('AE-CONTACT-02 - reject empty and invalid contact form data', async ({ page, contact }) => {
    await contact.open();

    await contact.submit.click();
    await expect(page).toHaveURL(/\/contact_us$/);
    await expect(contact.success).not.toBeVisible();

    await contact.name.fill('QA Automation');
    await contact.email.fill('invalid-email');
    await contact.subject.fill('Validation test');
    await contact.message.fill('Invalid email validation test');
    await contact.submit.click();

    await expect(page).toHaveURL(/\/contact_us$/);
    await expect(contact.success).not.toBeVisible();
  });
});
