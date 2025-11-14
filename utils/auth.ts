import { Page } from '@playwright/test';
import { LoginPage, ProductsPage } from '../pages';
import { getUserCredentials, UserCredentials } from './testData';

/**
 * Performs login with the given credentials
 * @param page - Playwright page object
 * @param credentials - Optional UserCredentials object (defaults to env vars or standard_user/secret_sauce)
 * @returns Promise that resolves when login is complete
 */
export async function login(
  page: Page,
  credentials?: UserCredentials
): Promise<ProductsPage> {
  const defaultUsername = process.env.DEFAULT_USERNAME || 'standard_user';
  const defaultPassword = process.env.DEFAULT_PASSWORD || 'secret_sauce';
  
  const creds = credentials || getUserCredentials(defaultUsername, defaultPassword);
  
  const loginPage = new LoginPage(page);
  await loginPage.goto('/');
  await loginPage.login(creds.username, creds.password);
  return new ProductsPage(page);
}

