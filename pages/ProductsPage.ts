import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly productSortContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.productSortContainer = page.locator('.product_sort_container');
  }

  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async addProductToCart(index: number = 0): Promise<void> {
    const product = this.inventoryItems.nth(index);
    const addToCartButton = product.locator('button').filter({ hasText: 'Add to cart' });
    await addToCartButton.click();
  }

  async removeProductFromCart(index: number = 0): Promise<void> {
    const product = this.inventoryItems.nth(index);
    const removeButton = product.locator('button').filter({ hasText: 'Remove' });
    await removeButton.click();
  }

  async getAddToCartButton(index: number = 0): Promise<Locator> {
    const product = this.inventoryItems.nth(index);
    return product.locator('button').filter({ hasText: 'Add to cart' });
  }

  async getRemoveButton(index: number = 0): Promise<Locator> {
    const product = this.inventoryItems.nth(index);
    return product.locator('button').filter({ hasText: 'Remove' });
  }

  async getButtonText(index: number = 0): Promise<string> {
    const product = this.inventoryItems.nth(index);
    const button = product.locator('button');
    return (await button.textContent()) || '';
  }

  async getCartBadgeCount(): Promise<string> {
    return await this.cartBadge.textContent() || '0';
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return await this.cartBadge.isVisible();
  }

  async clickProductName(index: number = 0): Promise<string> {
    const productName = this.inventoryItems.nth(index).locator('.inventory_item_name');
    const name = await productName.textContent();
    await productName.click();
    return name?.trim() || '';
  }

  async getProductName(index: number = 0): Promise<string> {
    const productName = this.inventoryItems.nth(index).locator('.inventory_item_name');
    return (await productName.textContent())?.trim() || '';
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.productSortContainer.selectOption(sortOption);
  }

  async goToCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }
}

