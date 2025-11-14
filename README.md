# Sauce Demo Playwright Test Suite

This project contains automated end-to-end tests for [Sauce Demo](https://www.saucedemo.com/) using Playwright.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

```bash
npm install
```

This will install Playwright and all required dependencies, including browser binaries.

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run test:report
```

## CI/CD Pipeline

This project includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that automatically runs tests on:

- **Push** to `master` or `develop` branches
- **Pull requests** to `master` or `develop` branches
- **Manual trigger** via workflow_dispatch

The CI pipeline:
- Runs tests on Ubuntu latest
- Tests across all browsers (Chromium, Firefox, WebKit)
- Uploads test reports and videos as artifacts
- Uses GitHub Actions annotations for test results
- Supports environment variables via GitHub Secrets (optional)

**Configuring CI Environment Variables (Optional):**
If you need to override default values in CI, add them as GitHub Secrets:
1. Go to your repository **Settings** → **Secrets and variables** → **Actions**
2. Add secrets: `BASE_URL`, `DEFAULT_USERNAME`, `DEFAULT_PASSWORD`
3. The workflow will use these values if set, otherwise defaults are used

To view CI results:
1. Go to the **Actions** tab in your GitHub repository
2. Click on the workflow run
3. Download artifacts to view HTML reports and test videos

## Configuration

The Playwright configuration is in `playwright.config.ts`. It includes:

- Base URL: `https://www.saucedemo.com` (configurable via environment variables)
- Test directory: `./tests`
- Browsers: Chromium, Firefox, and WebKit
- Screenshots on failure
- Trace collection on retry
- CI-specific reporters (GitHub Actions annotations)

## Environment Setup

This project uses environment variables for configuration. Create a `.env` file in the root directory with the following variables:

```env
# Application Base URL
BASE_URL=https://www.saucedemo.com

# Default User Credentials
DEFAULT_USERNAME=standard_user
DEFAULT_PASSWORD=secret_sauce

# Test Environment (dev, staging, prod)
ENV=dev
```

You can copy the example file:
```bash
cp .env.example .env
```

Then modify the values as needed for your environment.

## Test Data

The project uses [Faker.js](https://fakerjs.dev/) for generating test data. Test data utilities are located in `utils/testData.ts`:

- `getUserCredentials()` - Generates valid user credentials (uses env vars by default)
- `getInvalidUserCredentials()` - Generates random invalid credentials for negative testing
- `getCheckoutInfo()` - Generates random checkout information (name, postal code, etc.)

## Project Structure

```
saucedemo-playwright/
├── tests/
│   ├── login.spec.ts
│   ├── products.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── ... (other page objects)
├── utils/
│   ├── auth.ts (reusable login function)
│   └── testData.ts (Faker.js test data generators)
├── playwright.config.ts
├── .env (create from .env.example)
├── package.json
└── README.md
```

