import { expect } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class LoginPage extends AbstractPage {
  // selectors
  usernameInput
  passwordInput
  submitButton
  errorMessage
  keepmesignedin
  forgetPassword
  logInToZeroBankText

  constructor(page) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'Login' });
    this.passwordInput = page.locator('#user_password');
    this.submitButton = page.locator('text=Sign in');
    this.errorMessage = page.locator('.alert-error');
    // define a remember-me checkbox if present on the page (adjust selector if different)
    this.keepmesignedin = page.locator('#user_remember_me');
    this.forgetPassword = page.locator("a[href='/forgot-password.html']");
    this.logInToZeroBankText = page.locator('h3:has-text("Log in to ZeroBank")');
  }

  // perform login
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  // login with remember-me option
  async loginWithSignedIn(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // check if the remember-me exists before interacting
    if (await this.keepmesignedin.count() > 0) {
      await this.keepmesignedin.check();
    }
    await this.submitButton.click();
  }

  async assertLoginTitleText() {
    await expect(this.logInToZeroBankText).toHaveText('Log in to ZeroBank');
  }

  async assertErrorMessage() {
    await expect(this.errorMessage).toContainText('Login and/or password are wrong.');
  }

  async clickOnForgetPasswordLink() {
    await this.forgetPassword.click();
  }
}
