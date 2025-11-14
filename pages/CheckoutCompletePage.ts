import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  readonly pageTitle: Locator;
  readonly thankYouMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.thankYouMessage = page.locator('text=Thank you for your order!');
  }

  async isThankYouMessageVisible(): Promise<boolean> {
    return await this.thankYouMessage.isVisible();
  }
}

