
import { BasePage } from './BasePage.js';

export class HeaderPage extends BasePage {
  constructor(page) {
    super(page);

    this.products = page.locator('header').getByRole('link', { name: /Products/ });
    this.cart = page.locator('header').getByRole('link', { name: /Cart/ });
    this.login = page.locator('header').getByRole('link', {
      name: /Signup\s*\/\s*Login/
    });
    this.logout = page.locator('header').getByRole('link', { name: /Logout/ });
    this.deleteAccount = page.locator('header').getByRole('link', { name: /Delete Account/ });
    this.contact = page.locator('header').getByRole('link', { name: /Contact us/ });
  }
}
