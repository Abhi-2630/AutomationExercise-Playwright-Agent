
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Login locators
    this.loginForm = page.locator('.login-form');
    this.loginEmail = this.loginForm.getByPlaceholder('Email Address');
    this.loginPassword = this.loginForm.locator('input[name="password"]');
    this.loginButton = this.loginForm.getByRole('button', {
      name: 'Login',
      exact: true
    });

    // Signup locators
    this.signupForm = page.locator('form').filter({
      hasText: 'Signup'
    });

    this.signupName = page.getByRole('textbox', {
      name: 'Name'
    });

    this.signupEmail = this.signupForm.getByPlaceholder('Email Address');

    this.signupButton = this.signupForm.getByRole('button', {
      name: 'Signup',
      exact: true
    });

    // Error messages
    this.loginError = page.getByText(
      'Your email or password is incorrect!',
      { exact: true }
    );

    this.signupError = page.getByText(
      'Email Address already exist!',
      { exact: true }
    );
  }

  async open() {
    await this.goto('/login');
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async beginSignup(name, email) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
}
