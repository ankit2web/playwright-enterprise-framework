import { test } from '../../fixtures/baseFixture';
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
    // 1. Login
    await loginPage.navigate();
    await loginPage.login(standardUser.username, standardUser.password);
    await homePage.assertUserLoggedIn();

    // 2. Search Product
    await homePage.searchProduct(orderProduct.name);

    // 3. Add to Cart
    await productPage.selectProductByName(orderProduct.name);
    await productPage.addCurrentProductToCart();
    await productPage.navigateToCart();

    // 4. Checkout
    await cartPage.assertProductInCart(orderProduct.name);
    await cartPage.proceedToCheckout();
    await cartPage.assertOrderSuccessful();

    // 5. Logout
    await homePage.logout();
  });
});
