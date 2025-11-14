import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly productName: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('.inventory_details_name');
  }

  async getProductName(): Promise<string> {
    return (await this.productName.textContent())?.trim() || '';
  }
}

