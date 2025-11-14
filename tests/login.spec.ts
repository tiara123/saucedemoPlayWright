import { test, expect } from '@playwright/test';
import { LoginPage, ProductsPage } from '../pages';
import { getUserCredentials, getInvalidUserCredentials } from '../utils/testData';

test.describe('Sauce Demo Login', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const credentials = getUserCredentials();
    await loginPage.goto('/');
    
    // Verify we're on the login page
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(loginPage.pageTitle).toBeVisible();
    
    // Login with standard user credentials
    await loginPage.login(credentials.username, credentials.password);
    
    // Verify successful login - should see products page
    const productsPage = new ProductsPage(page);
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(productsPage.pageTitle).toHaveText('Products');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const invalidCredentials = getInvalidUserCredentials();
    await loginPage.goto('/');
    
    // Try to login with invalid credentials
    await loginPage.login(invalidCredentials.username, invalidCredentials.password);
    
    // Verify error message appears
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Epic sadface');
  });

  test('should show error when username is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const credentials = getUserCredentials();
    await loginPage.goto('/');
    
    // Try to login without username
    await loginPage.passwordInput.fill(credentials.password);
    await loginPage.loginButton.click();
    
    // Verify error message appears
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('should show error when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const credentials = getUserCredentials();
    await loginPage.goto('/');
    
    // Try to login without password
    await loginPage.usernameInput.fill(credentials.username);
    await loginPage.loginButton.click();
    
    // Verify error message appears
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Password is required');
  });
});

