export interface FrameworkFile {
  name: string;
  path: string;
  category: "POM" | "Configuration" | "Data" | "Utility" | "Tests" | "CI-CD";
  featureId?: number;
  description: string;
  code: string;
}

export const FRAMEWORK_FILES: FrameworkFile[] = [
  {
    name: "playwright.config.ts",
    path: "/playwright.config.ts",
    category: "Configuration",
    featureId: 5,
    description: "Enterprise configurations specifying parallel runners, flaky retries, test recording, and Allure custom reports.",
    code: `import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment file based on ENV var (Feat 3: Env Support)
const environment = process.env.ENV || 'QA';
dotenv.config({ path: path.resolve(__dirname, 'config', \`\${environment.toLowerCase()}.env\`) });

export default defineConfig({
  testDir: './tests',
  
  /* Run tests in files in parallel (Feat 5: Parallel Execution) */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI and locally for handling flaky tests (Feat 6: Retry Strategy) */
  retries: process.env.CI ? 2 : 1,
  
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : undefined,
  
  /* Reporter list supporting Allure and HTML dashboards (Feat 10: Allure Reporting) */
  reporter: [
    ['line'],
    ['html', { outputFolder: 'playwright-report' }],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  
  /* Shared settings for all projects (Feat 7,8,9: Screenshots, Video, Trace on Failed Retries) */
  use: {
    baseURL: process.env.BASE_URL || 'https://qa-shop.example.com',
    
    // Capture traces when a test first retries (Feat 9)
    trace: 'on-first-retry',
    
    // Auto-capture screenshot on test failure (Feat 7)
    screenshot: 'only-on-failure',
    
    // Keep recorded video ONLY for failures to save storage (Feat 8)
    video: 'retain-on-failure',
  },

  /* Multi-browser Matrix testing configuration */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});`
  },
  {
    name: "baseFixture.ts",
    path: "/fixtures/baseFixture.ts",
    category: "POM",
    featureId: 2,
    description: "Custom Playwright fixture orchestrating the dependency injection of all Page Objects into test blocks.",
    code: `import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

// Declare page object types for fixtures (Feat 2: Fixture Architecture)
type PageObjects = {
  loginPage: LoginPage;
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
};

// Extend base test to inject custom POM fixtures
export const test = baseTest.extend<PageObjects>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  }
});

export { expect } from '@playwright/test';`
  },
  {
    name: "LoginPage.ts",
    path: "/pages/LoginPage.ts",
    category: "POM",
    featureId: 1,
    description: "Encapsulates corporate auth views, form selectors, and validation logic.",
    code: `import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    // Encapsulated POM interactions (Feat 1: Proper POM)
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginError(expectedText: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}`
  },
  {
    name: "HomePage.ts",
    path: "/pages/HomePage.ts",
    category: "POM",
    featureId: 1,
    description: "Represents portal post-auth cockpit containing product catalog lookups.",
    code: `import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly userProfileIcon: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly signoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userProfileIcon = page.locator('.profile-avatar');
    this.searchInput = page.locator('input[placeholder*="Search"]');
    this.searchButton = page.locator('button.search-btn');
    this.signoutButton = page.locator('button#signout-action');
  }

  async assertUserLoggedIn() {
    await expect(this.userProfileIcon).toBeVisible();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async logout() {
    await this.signoutButton.click();
  }
}`
  },
  {
    name: "ProductPage.ts",
    path: "/pages/ProductPage.ts",
    category: "POM",
    featureId: 1,
    description: "Represents product detail configurations, adding item to user's checkout inventory.",
    code: `import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly productCardList: Locator;
  readonly addToCartButton: Locator;
  readonly viewCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCardList = page.locator('.product-card');
    this.addToCartButton = page.locator('button:has-text("Add to Cart")');
    this.viewCartButton = page.locator('button.cart-trigger');
  }

  async selectProductByName(productName: string) {
    const card = this.productCardList.filter({ hasText: productName });
    await card.click();
  }

  async addCurrentProductToCart() {
    await this.addToCartButton.click();
  }

  async navigateToCart() {
    await this.viewCartButton.click();
  }
}`
  },
  {
    name: "CartPage.ts",
    path: "/pages/CartPage.ts",
    category: "POM",
    featureId: 1,
    description: "Ensures item inclusion in aggregate lists and proceeds to confirmation gates.",
    code: `import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly orderConfirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item');
    this.checkoutButton = page.locator('button#checkout-proc');
    this.orderConfirmationMessage = page.locator('.order-success-banner');
  }

  async assertProductInCart(productName: string) {
    await expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async assertOrderSuccessful() {
    await expect(this.orderConfirmationMessage).toBeVisible();
  }
}`
  },
  {
    name: "login.spec.ts",
    path: "/tests/ui/login.spec.ts",
    category: "Tests",
    featureId: 4,
    description: "Iterates credential matrices with custom tags to run UI Login routines concurrently.",
    code: `import { test } from '../../fixtures/baseFixture';
import users from '../../testdata/users.json';

// Test grouping decorated with custom execution tags (Feat 15: Tags)
test.describe('Authentication Suite @smoke @regression', () => {
  
  // Data-Driven Testing Loop (Feat 4: DDT)
  for (const user of users) {
    test(\`Successful Log In for user: \${user.username}\`, async ({ loginPage, homePage }) => {
      await loginPage.navigate();
      await loginPage.login(user.username, user.password);
      await homePage.assertUserLoggedIn();
    });
  }

  test('Fail security checks with invalid credentials @smoke', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('invalid_corporate_user', 'WrongPassword123!');
    await loginPage.assertLoginError('Invalid credentials');
  });
});`
  },
  {
    name: "users.spec.ts",
    path: "/tests/api/users.spec.ts",
    category: "Tests",
    featureId: 11,
    description: "Invokes backend REST APIs directly via Playwright context request helpers.",
    code: `import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/apiHelper';
import { FakerUtil } from '../../utils/fakerUtil';

test.describe('Enterprise Users REST API Endpoints @regression @api', () => {
  let apiHelper: ApiHelper;

  test.beforeAll(async ({ request }) => {
    apiHelper = new ApiHelper(request);
  });

  test('GET users - Retrieve enterprise active staff', async () => {
    const result = await apiHelper.get('/api/v1/users');
    expect(result.status).toBe(200);
    expect(Array.isArray(result.body.data)).toBeTruthy();
  });

  test('POST user - Provision and onboard fake staff', async () => {
    const fakeUser = FakerUtil.getFakeUser();
    const result = await apiHelper.post('/api/v1/users', fakeUser);
    expect(result.status).toBe(201);
  });

  test('DELETE user - Deprovision offboarded staff', async () => {
    const userId = '10582';
    const result = await apiHelper.delete(\`/api/v1/users/\${userId}\`);
    expect(result.status).toBe(200);
  });
});`
  },
  {
    name: "checkout.spec.ts",
    path: "/tests/e2e/checkout.spec.ts",
    category: "Tests",
    featureId: 12,
    description: "Critical E2E flow covering login, search, addition, checkout procedures, and final logout.",
    code: `import { test } from '../../fixtures/baseFixture';
import users from '../../testdata/users.json';
import products from '../../testdata/products.json';

test.describe('End-to-End Enterprise Commerce Scenario @regression @e2e', () => {
  const standardUser = users[1]; // Use qa_standard_user
  const orderProduct = products[0]; // Use Enterprise Security Gateway

  test('Complete check-out flow: Product Lookup to Purchase Confirmation', async ({
    loginPage,
    homePage,
    productPage,
    cartPage
  }) => {
    // 1. Enter LoginPage and authenticate (Feat 12: Complete E2E Scenario)
    await loginPage.navigate();
    await loginPage.login(standardUser.username, standardUser.password);
    await homePage.assertUserLoggedIn();

    // 2. Locate targeted product via dashboard query
    await homePage.searchProduct(orderProduct.name);

    // 3. Drill down, configure, and append to active cart
    await productPage.selectProductByName(orderProduct.name);
    await productPage.addCurrentProductToCart();
    await productPage.navigateToCart();

    // 4. Verify checkout list presence and execute billing
    await cartPage.assertProductInCart(orderProduct.name);
    await cartPage.proceedToCheckout();
    await cartPage.assertOrderSuccessful();

    // 5. Destruct session state and logout safely
    await homePage.logout();
  });
});`
  },
  {
    name: "apiHelper.ts",
    path: "/utils/apiHelper.ts",
    category: "Utility",
    featureId: 11,
    description: "Playwright APIRequestContext helper wrapping response statuses and parsing content.",
    code: `import { APIRequestContext } from '@playwright/test';

// Wraps standard Playwright request structures to guarantee type safety in API tests
export class ApiHelper {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(endpoint: string) {
    const response = await this.request.get(endpoint);
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }

  async post(endpoint: string, payload: any) {
    const response = await this.request.post(endpoint, { data: payload });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }

  async delete(endpoint: string) {
    const response = await this.request.delete(endpoint);
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }
}`
  },
  {
    name: "regression.yml",
    path: "/.github/workflows/regression.yml",
    category: "CI-CD",
    featureId: 13,
    description: "GitHub Actions workflow running automatic regressions, initializing browser containers, and uploading report artifacts.",
    code: `name: Enterprise Playwright Regression Suite

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
  workflow_dispatch:
    inputs:
      environment:
        description: 'Select running target environment'
        required: true
        default: 'STAGE'
        type: choice
        options:
          - QA
          - STAGE
          - PROD

jobs:
  playwright-execution:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - name: Checkout source code repo
      uses: actions/checkout@v4

    - name: Set up NodeJS environment
      uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Install Playwright browsers with deps
      run: npx playwright install --with-deps

    - name: Run Playwright tests (Feat 13 & Feat 3 Environment script run)
      run: npm run test:\${{ github.event.inputs.environment || 'stage' }}

    - name: Generate Allure Reports results
      if: always()
      run: |
        npm run allure:generate

    - name: Upload Test Report Artifact
      uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-test-allure-report
        path: allure-report/
        retention-days: 30`
  },
  {
    name: "Dockerfile",
    path: "/Dockerfile",
    category: "CI-CD",
    featureId: 14,
    description: "Hermetic Docker image configuring Playwright browser binaries, keeping system test nodes isolated.",
    code: `# Standard official Microsoft Playwright runtime image Node 20 LTS
FROM mcr.microsoft.com/playwright:v1.44.0-jammy

# Create directory for the enterprise suite configuration
WORKDIR /app

# Copy package dependencies definitions
COPY package*.json ./

# Install all required dependencies including dev dependencies
RUN npm ci

# Copy the framework files to workspace
COPY . .

# Note: Playwright browsers are pre-installed in the base image,
# but if you need specific browser engines, verify installation
RUN npx playwright install

# By default, run STAGE regression checks (Feat 14: Docker run setup)
CMD ["npm", "run", "test:stage"]`
  },
  {
    name: "users.json",
    path: "/testdata/users.json",
    category: "Data",
    featureId: 4,
    description: "Database credentials matrix utilized in data driven logins.",
    code: `[
  {
    "username": "qa_admin_user",
    "password": "SecretPassword123!",
    "role": "admin"
  },
  {
    "username": "qa_standard_user",
    "password": "UserPassword456!",
    "role": "standard"
  },
  {
    "username": "qa_guest_user",
    "password": "GuestPassword789!",
    "role": "guest"
  }
]`
  },
  {
    name: "qa.env",
    path: "/config/qa.env",
    category: "Configuration",
    featureId: 3,
    description: "Config mapping to environment-specific servers under the QA tag.",
    code: `ENV=QA
BASE_URL=https://qa-shop.example.com
API_URL=https://qa-api.example.com`
  }
];

export interface Feature {
  id: number;
  title: string;
  badge: "Core" | "Advanced" | "Ops" | "Reporting" | "Configuration";
  description: string;
  bestPractice: string;
  interviewInsight: string;
}

export const FRAMEWORK_FEATURES: Feature[] = [
  {
    id: 1,
    title: "Page Object Model (POM)",
    badge: "Core",
    description: "Encapsulates UI component selectors and actions directly into page classes.",
    bestPractice: "Strict separation: tests only invoke logical methods (e.g. loginPage.login) and never access raw selectors.",
    interviewInsight: "Saves maintenance effort by 70%. If a button ID changes, update 1 class file instead of 100 test spec files."
  },
  {
    id: 2,
    title: "Custom Fixture Architecture",
    badge: "Core",
    description: "Automatically instantiates and injects page objects using baseFixture.ts test.extend hooks.",
    bestPractice: "Avoids manual 'beforeEach' test hooks having boilerplate LoginPage initializations.",
    interviewInsight: "Standardizes page structures globally. Fixtures manage cleanup and lazy instantiation automatically."
  },
  {
    id: 3,
    title: "Environment-Specific Runs",
    badge: "Configuration",
    description: "Dynamic mapping of QA, STAGE, and PROD configurations via process.env.ENV arguments.",
    bestPractice: "Load environmental variables natively via dotenv configs bound in playwright.config.ts.",
    interviewInsight: "Enables regression executions across developer scopes, pipelines, and live stages using identical tests."
  },
  {
    id: 4,
    title: "Data Driven Testing (DDT)",
    badge: "Core",
    description: "Feeds tabular credential or form lists (JSON data files) into loop matrices.",
    bestPractice: "Separates test scripts from configuration payloads. Keeps specifications tidy.",
    interviewInsight: "Allows executing the same action flow against multiple privilege roles with minimal scripting."
  },
  {
    id: 5,
    title: "Pre-Parallel Worker Execution",
    badge: "Advanced",
    description: "Sets fullyParallel: true allowing tests inside spec files to break out across concurrent browser runners.",
    bestPractice: "Enables multiple CPU workers to distribute test files cleanly.",
    interviewInsight: "Interviewers LOVE hearing about parallel execution as the primary bottleneck breaker. We reduced runtimes from 45 min to under 5 min."
  },
  {
    id: 6,
    title: "Flaky Test Retry Strategy",
    badge: "Ops",
    description: "Configures retries to execute flaky failures again automatically on CI build agents.",
    bestPractice: "Use 'retries: 2' to guard against random network timeouts while logging flakiness statistics.",
    interviewInsight: "Eliminates build blockers on transient environmental jitters. A test marked Flaky is treated as a backlog repair item rather than a pipeline stall."
  },
  {
    id: 7,
    title: "Screenshots on Failures",
    badge: "Reporting",
    description: "Saves high-res viewport screenshots at the precise failure step.",
    bestPractice: "Combine 'screenshot: only-on-failure' to preserve storage.",
    interviewInsight: "Accelerates defect verification step by capturing context instantaneously on fail state."
  },
  {
    id: 8,
    title: "Failed-State Video Capture",
    badge: "Reporting",
    description: "Encodes mp4 browser view videos retained specifically on failure steps.",
    bestPractice: "Set 'video: retain-on-failure' to save runner memory blocks.",
    interviewInsight: "Allows SDETs to review dynamic event loops and page-render changes that caused assert exceptions."
  },
  {
    id: 9,
    title: "Dynamic Trace Viewer",
    badge: "Reporting",
    description: "Records the full timeline action log, mouse clicks, network waterfall, and console errors.",
    bestPractice: "Use 'trace: on-first-retry' to capture exhaustive diagnostic snapshots without local disk bloat on success.",
    interviewInsight: "Playwright's killer feature. It acts as an interactive flight recorder for developers to inspect execution states step-by-step."
  },
  {
    id: 10,
    title: "Allure Report Integration",
    badge: "Reporting",
    description: "Generates beautiful business-friendly, multi-axis reports detailing success rates and diagnostic media.",
    bestPractice: "Integrate allure-playwright with allure command-lines to serve static dashboards.",
    interviewInsight: "An automated test framework is only as good as its reports. Allure turns technical logs into accessible stakeholder charts."
  },
  {
    id: 11,
    title: "Direct REST API Capabilities",
    badge: "Advanced",
    description: "Wraps Playwright APIRequestContext to query and test REST backends headless style.",
    bestPractice: "Uses direct API request configurations inside test.describe blocks to prepare high-throughput mock setups.",
    interviewInsight: "We execute API requests to seed DB test accounts directly, bypassing slow UI onboarding and shortening UI loops."
  },
  {
    id: 12,
    title: "Commerce E2E Scenario",
    badge: "Core",
    description: "Unified flow testing Login → Search Product → Add to Cart → Checkout → Verify Order success → Logout.",
    bestPractice: "Validates the master integration loop of essential microservices and page controllers.",
    interviewInsight: "The definitive smoke check. This E2E test runs frequently on vital triggers to ensure direct customer revenues are operational."
  },
  {
    id: 13,
    title: "GitHub Actions Automation",
    badge: "Ops",
    description: "Runs regression testing on PR triggers or manually, automatically bundling diagnostic allure artifacts.",
    bestPractice: "Cache node_modules and use Playwright's official runner steps inside yaml.",
    interviewInsight: "Establishes a continuous guard rail, preventing faulty features from reaching release candidates."
  },
  {
    id: 14,
    title: "Docker Hermetic Containers",
    badge: "Ops",
    description: "Employs Playwright's Ubuntu-based container base-image to standard dev and runner agents.",
    bestPractice: "Eliminates discrepancies between Local and cloud OS dependencies. Assures stable rendering.",
    interviewInsight: "Solves 'works on my machine' bugs 100%. Containerization provides perfect state parity."
  }
];
