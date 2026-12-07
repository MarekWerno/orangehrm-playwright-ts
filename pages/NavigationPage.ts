import { Page, Locator } from '@playwright/test';

export class NavigationPage {
  readonly page: Page;
  readonly profileDropdown: Locator;
  readonly aboutMenuItem: Locator;
  readonly supportMenuItem: Locator;
  readonly changePasswordMenuItem: Locator;
  readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileDropdown = page.locator('.oxd-userdropdown-tab');
    this.aboutMenuItem = page.getByRole('menuitem', { name: 'About' });
    this.supportMenuItem = page.getByRole('menuitem', { name: 'Support' });
    this.changePasswordMenuItem = page.getByRole('menuitem', { name: 'Change Password' });
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
  }

  async selectAboutMenuItem() {
    await this.profileDropdown.click();
    await this.aboutMenuItem.click();
  }
  
  async selectSupportMenuItem() {
    await this.profileDropdown.click();
    await this.supportMenuItem.click();
  }

  async selectChangePasswordMenuItem() {
    await this.profileDropdown.click();
    await this.changePasswordMenuItem.click();
  }

    async selectLogoutMenuItem() {
    await this.profileDropdown.click();
    await this.logoutMenuItem.click();
  }
}
