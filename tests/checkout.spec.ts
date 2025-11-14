import { test, expect } from '@playwright/test';
import { ProductsPage, CartPage, CheckoutStepOnePage, CheckoutStepTwoPage, CheckoutCompletePage } from '../pages';
import { login } from '../utils/auth';
import { getCheckoutInfo } from '../utils/testData';

test.describe('Sauce Demo Checkout', () => {
  // Login and add items to cart before each test
  test.beforeEach(async ({ page }) => {
    const productsPage = await login(page);
    await expect(page).toHaveURL(/.*inventory.html/);
    
    // Add product to cart
    await productsPage.addProductToCart(0);
    
    // Go to cart and proceed to checkout
    await productsPage.goToCart();
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
  });

  test('should show error when checkout information is incomplete', async ({ page }) => {
    const checkoutStepOnePage = new CheckoutStepOnePage(page);
    
    // Try to continue without filling information
    await checkoutStepOnePage.continue();
    
    // Verify error message appears
    await expect(checkoutStepOnePage.errorMessage).toBeVisible();
    await expect(checkoutStepOnePage.errorMessage).toContainText('First Name is required');
  });

  test('should be able to complete checkout with valid information', async ({ page }) => {
    const checkoutStepOnePage = new CheckoutStepOnePage(page);
    const checkoutStepTwoPage = new CheckoutStepTwoPage(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);
    const checkoutInfo = getCheckoutInfo();
    
    // Fill checkout information
    await checkoutStepOnePage.fillCheckoutInformation(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutStepOnePage.continue();
    
    // Verify we're on checkout overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(checkoutStepTwoPage.pageTitle).toHaveText('Checkout: Overview');
    
    // Verify order summary is displayed
    await expect(checkoutStepTwoPage.cartItems).toBeVisible();
    await expect(checkoutStepTwoPage.summaryInfo).toBeVisible();
    
    // Complete the order
    await checkoutStepTwoPage.finish();
    
    // Verify order completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutCompletePage.pageTitle).toHaveText('Checkout: Complete!');
    await expect(checkoutCompletePage.thankYouMessage).toBeVisible();
  });

  test('should be able to cancel checkout', async ({ page }) => {
    const checkoutStepOnePage = new CheckoutStepOnePage(page);
    const cartPage = new CartPage(page);
    
    // Click cancel button
    await checkoutStepOnePage.cancel();
    
    // Verify we're back on cart page (cancel returns to cart, not products)
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  test('should display correct order summary', async ({ page }) => {
    const checkoutStepOnePage = new CheckoutStepOnePage(page);
    const checkoutStepTwoPage = new CheckoutStepTwoPage(page);
    const checkoutInfo = getCheckoutInfo();
    
    // Fill checkout information
    await checkoutStepOnePage.fillCheckoutInformation(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutStepOnePage.continue();
    
    // Verify order summary elements
    await expect(checkoutStepTwoPage.subtotalLabel).toBeVisible();
    await expect(checkoutStepTwoPage.taxLabel).toBeVisible();
    await expect(checkoutStepTwoPage.totalLabel).toBeVisible();
  });
});

