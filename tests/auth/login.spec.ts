import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

// 1. Scoped ONLY to this describe block: starts completely logged out
test.describe('Unauthenticated Login Validations', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC-03: Display error message when using invalid login credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'wrong-password');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});