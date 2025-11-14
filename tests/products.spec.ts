import { test, expect } from '@playwright/test';
import { ProductsPage, ProductDetailsPage } from '../pages';
import { login } from '../utils/auth';

test.describe('Sauce Demo Products', () => {
  // Login before each test
  test.beforeEach(async ({ page }) => {
    await login(page);
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should display products page after login', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Verify products page elements
    await expect(productsPage.pageTitle).toHaveText('Products');
    await expect(productsPage.inventoryItems).toHaveCount(6);
  });

  test('should be able to add product to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Add first product to cart
    await productsPage.addProductToCart(0);
    
    // Verify button changes to "Remove"
    const buttonText = await productsPage.getButtonText(0);
    expect(buttonText).toBe('Remove');
    
    // Verify cart badge shows 1 item
    await expect(productsPage.cartBadge).toHaveText('1');
  });

  test('should be able to remove product from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Add product to cart first
    await productsPage.addProductToCart(0);
    
    // Remove product from cart
    await productsPage.removeProductFromCart(0);
    
    // Verify button changes back to "Add to cart"
    const buttonText = await productsPage.getButtonText(0);
    expect(buttonText).toBe('Add to cart');
    
    // Verify cart badge is not visible
    await expect(productsPage.cartBadge).not.toBeVisible();
  });

  test('should be able to view product details', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Click on first product name
    const productName = await productsPage.clickProductName(0);
    
    // Verify we're on product details page
    await expect(page).toHaveURL(/.*inventory-item.html/);
    const productDetailsPage = new ProductDetailsPage(page);
    await expect(productDetailsPage.productName).toHaveText(productName);
  });

  test('should be able to sort products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    // Get first product name before sorting
    const firstProductBefore = await productsPage.getProductName(0);
    
    // Sort by Name (Z to A)
    await productsPage.sortProducts('za');
    
    // Get first product name after sorting
    const firstProductAfter = await productsPage.getProductName(0);
    
    // Verify products are sorted differently
    expect(firstProductBefore).not.toBe(firstProductAfter);
  });
});

