
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';

const VALID_EMAIL = process.env.TEST_EMAIL;
const VALID_PASSWORD = process.env.TEST_PASSWORD;

test.describe('Authenticated Account Behaviour', () => {
  let loginPage: LoginPage;
  let accountPage: AccountPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    accountPage = new AccountPage(page);

    await loginPage.goto();
  });

  test('should log in and verify account information', async ({ page }) => {
    // Ensure credentials are configured.
    expect(VALID_EMAIL).toBeTruthy();
    expect(VALID_PASSWORD).toBeTruthy();

    await loginPage.login(VALID_EMAIL!, VALID_PASSWORD!);

    // Verify successful login.
    await expect(page).toHaveURL(/\/account$/);

    // Verify the actual account heading.
    await expect(accountPage.accountHeading).toHaveText('My account');

    // Verify the authenticated user's email.
   // await expect(accountPage.accountEmail).toHaveText(VALID_EMAIL!);
  });

  test('should maintain authentication after reload and navigation', async ({ page }) => {
    await loginPage.login(VALID_EMAIL!, VALID_PASSWORD!);

    await expect(page).toHaveURL(/\/account$/);

    // Verify session persistence after reload.
    await page.reload();

    await expect(page).toHaveURL(/\/account$/);
    await expect(accountPage.accountHeading).toHaveText('My account');

    // Navigate to another protected account route.
    await accountPage.gotoProfile();

    // Verify the user remains authenticated.
    await expect(page).toHaveURL(/\/account\/profile$/);
    await expect(page).not.toHaveURL(/\/auth\/login/);
  });

  test('should terminate session after logout', async ({ page }) => {
    await loginPage.login(VALID_EMAIL!, VALID_PASSWORD!);

    await expect(page).toHaveURL(/\/account$/);

    // Sign out.
    await accountPage.signOut();

    await expect(page).toHaveURL(/\/auth\/login$/);

    // Attempt to access the protected account page again.
    await accountPage.goto();

    // Verify access is denied after logout.
    await expect(page).toHaveURL(/\/auth\/login$/);
  });

  test('should prevent unauthenticated access to account pages', async ({ page }) => {
    // Attempt direct access without logging in.
    await accountPage.goto();

    await expect(page).toHaveURL(/\/auth\/login$/);

    // Attempt access to another protected page.
    await accountPage.gotoProfile();

    await expect(page).toHaveURL(/\/auth\/login$/);
  });
});
