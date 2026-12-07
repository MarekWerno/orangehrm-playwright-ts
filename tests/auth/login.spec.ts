import { test, expect } from '../../fixtures/fixtures';

// 1. Scoped ONLY to this describe block: starts completely logged out
test.describe('Unauthenticated Login Validations', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC-03: Display error message when using invalid login credentials', async ({ page, loginPage }) => {
    await loginPage.login('Admin', 'wrong-password');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});