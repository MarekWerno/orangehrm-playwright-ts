import { Page, Locator } from '@playwright/test';

export class AdminUsersPage {
  readonly page: Page;
  readonly usernameFilterInput: Locator;
  readonly searchButton: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameFilterInput = page
      .locator('.oxd-input-group', { hasText: 'Username' })
      .locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.tableRows = page.locator('.oxd-table-card .oxd-table-row');
  }

  async goto() {
    await this.page.goto('/web/index.php/admin/viewSystemUsers');
  }

  async filterByUsername(username: string) {
    await this.usernameFilterInput.fill(username);
    await this.searchButton.click();
  }

  getRowByText(text: string): Locator {
    return this.tableRows.filter({ hasText: text }).first();
  }
}
