class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByLabel('Username');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.message = page.getByRole('alert');
  }
  async login(user, pass) {
    await this.page.goto('/');
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
module.exports = { LoginPage };
