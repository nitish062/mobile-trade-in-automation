class TradePage {
  constructor(page) {
    this.page = page;
    this.model = page.getByLabel('Model');
    this.price = page.locator('#price');
    this.status = page.locator('#status');
    this.message = page.getByRole('alert');
  }
  async getQuote({ model, screenCracked, batteryWeak, hasCharger }) {
    await this.model.selectOption(model);
    await this.page.getByLabel('Screen is cracked').setChecked(screenCracked);
    await this.page.getByLabel('Battery drains fast').setChecked(batteryWeak);
    await this.page.getByLabel('I have the charger').setChecked(hasCharger);
    await this.page.getByRole('button', { name: 'Get price' }).click();
  }
  async bookPickup({ phone, pincode, date }) {
    await this.page.getByLabel('Mobile number').fill(phone);
    await this.page.getByLabel('Pincode').fill(pincode);
    await this.page.getByLabel('Pickup date').fill(date);
    await this.page.getByRole('button', { name: 'Book pickup' }).click();
  }
  async cancelOrder() {
    await this.page.getByRole('button', { name: 'Cancel order' }).click();
  }
}
module.exports = { TradePage };
