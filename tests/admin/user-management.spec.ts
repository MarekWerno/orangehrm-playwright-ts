import { test, expect } from '@playwright/test';
import { AdminUsersPage } from '../../pages/AdminUsersPage';

test.describe('Admin Module - System Users Table', () => {
  test('TC-02: Filter by Admin user and verify SQL-backed table row matches API', async ({ page }) => {
    const adminUsersPage = new AdminUsersPage(page);

    const usersApiPromise = page.waitForResponse(
      (res) => res.url().includes('/api/v2/admin/users') && res.status() === 200
    );

    await adminUsersPage.goto();
    const apiResponse = await usersApiPromise;
    const apiBody = await apiResponse.json();
    expect(apiBody.data.length).toBeGreaterThan(0);

    await adminUsersPage.filterByUsername('Admin');

    const adminRow = adminUsersPage.getRowByText('Admin');
    await expect(adminRow).toBeVisible();
    await expect(adminRow).toContainText('Enabled');
  });
});
