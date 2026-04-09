//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgotPasswordPage extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  SignInButton = Locator
  ForgetpasswordLink = Locator
  ForgotPasswordTitle = Locator
  TextMessageOnForgotpasswordPAge = Locator
  EmailInput = Locator
  SendPasswordButton = Locator
  CofirmationMessage = Locator
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.SignInButton = page.getByRole('button', { name: 'Signin' })//page.locator('#user_login')
    this.ForgetpasswordLink = page.getByRole('link', { name: 'Forgot your password ?' })
    this.TextMessageOnForgotpasswordPAge = page.getByText('So you forgot your password? Give us your email address and we will email it to you.', { exact: true })
    this.ForgotPasswordTitle = page.getByRole('heading', { name: 'Forgotten Password' })
    this.EmailInput = page.getByRole('textbox', { name: 'Email' }) 
    this.SendPasswordButton = page.getByRole('button')
    this.CofirmationMessage = page.locator("//div[@class='offset3 span6']")

  }
  
  async clickonSignInButton() {
    await this.SignInButton.click()
  }

  // Define login page methods
  async clickonForgetPasswordLink() {
    await this.ForgetpasswordLink.click()
    await expect(this.ForgotPasswordTitle).toHaveText('Forgotten Password.')
   
  }
  async ForgetPasswordReset(EmailID) {
    await this.EmailInput.type(EmailID) 
    await this.SendPasswordButton.click()    
  }


  async assertForgotpasswordConfirmation(email) {
//await expect(this.forgotPasswordDescription).toContainText('Your password will be sent to the following email: '+email);
    await expect(this.CofirmationMessage).toContainText('Your password will be sent to the following email: '+ email)
  }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }