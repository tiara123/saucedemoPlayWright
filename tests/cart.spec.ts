import { test, expect } from '@playwright/test';
import { ProductsPage, CartPage, CheckoutStepOnePage } from '../pages';
import { login } from '../utils/auth';

test.describe('Sauce Demo Shopping Cart', () => {
  // Login and add items to cart before each test
  test.beforeEach(async ({ page }) => {
    const productsPage = await login(page);
    await expect(page).toHaveURL(/.*inventory.html/);
    
    // Add two products to cart
    await productsPage.addProductToCart(0);
    await productsPage.addProductToCart(1);
  });

  test('should display cart with added items', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    
    // Click on cart icon
    await productsPage.goToCart();
    
    // Verify we're on cart page
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
    
    // Verify cart has 2 items
    await expect(cartPage.cartItems).toHaveCount(2);
  });

  test('should be able to remove item from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    
    // Go to cart
    await productsPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    
    // Remove first item
    await cartPage.removeItem(0);
    
    // Verify only 1 item remains
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('should be able to continue shopping', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    
    // Go to cart
    await productsPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    
    // Click continue shopping
    await cartPage.continueShopping();
    
    // Verify we're back on products page
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(productsPage.pageTitle).toHaveText('Products');
  });

  test('should be able to proceed to checkout', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutStepOnePage = new CheckoutStepOnePage(page);
    
    // Go to cart
    await productsPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    
    // Click checkout button
    await cartPage.proceedToCheckout();
    
    // Verify we're on checkout step one page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(checkoutStepOnePage.pageTitle).toHaveText('Checkout: Your Information');
  });
});

