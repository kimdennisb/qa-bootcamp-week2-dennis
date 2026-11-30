
import { type Page, type Locator } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly accountHeading: Locator;
  readonly accountEmail: Locator;
  readonly navMenu: Locator;
  readonly signOutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountHeading = page.locator('[data-test="page-title"]');

    // Confirm this selector against the actual account page DOM.
    this.accountEmail = page.locator('[data-test="user-email"]');

    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.signOutButton = page.locator('[data-test="nav-sign-out"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/account');
  }

  async gotoProfile(): Promise<void> {
    await this.page.goto('/account/profile');
  }

  async signOut(): Promise<void> {
    await this.navMenu.click();
    await this.signOutButton.click();
  }
}
