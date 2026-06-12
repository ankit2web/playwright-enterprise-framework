import { test } from '../../fixtures/baseFixture';
import users from '../../testdata/users.json';

test.describe('Authentication Suite @smoke @regression', () => {
  // Iterate through users for Data-Driven Testing (Feat 4)
  for (const user of users) {
    test(`Successful Log In for user: ${user.username}`, async ({ loginPage, homePage }) => {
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
});
