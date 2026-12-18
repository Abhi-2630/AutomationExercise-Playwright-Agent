
import { BasePage } from './BasePage.js';

export class ContactPage extends BasePage {
  constructor(page) {
    super(page);

    this.name = page.getByRole('textbox', { name: 'Name', exact: true });
    this.email = page.getByRole('textbox', { name: 'Email', exact: true });
    this.subject = page.getByRole('textbox', { name: 'Subject', exact: true });
    this.message = page.getByRole('textbox', { name: 'Your Message Here' });
    this.submit = page.getByRole('button', { name: 'Submit', exact: true });

    // Contact form success message only
    this.success = page.locator('#contact-page').getByText(
      /Success! Your details have been submitted successfully/
    );
  }

  async open() {
    await this.goto('/contact_us');
  }
}
