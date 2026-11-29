import { Header } from '../components/Header.js';
import { slugOf } from '../data/products.js';
import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page, '/inventory.html');
    this.header = new Header(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  addToCartButton(product) {
    return this.page.getByTestId(`add-to-cart-${slugOf(product)}`);
  }

  removeButton(product) {
    return this.page.getByTestId(`remove-${slugOf(product)}`);
  }

  async addToCart(...products) {
    for (const product of products) {
      await this.addToCartButton(product).click();
    }
  }

  async removeFromCart(product) {
    await this.removeButton(product).click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }
}