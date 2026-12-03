import { test as setup , expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const adminFile = 'playwright/.auth/admin.json';

setup('TC-01: Authenticate as OrangeHRM Admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });

  await page.context().storageState({ path: adminFile });
});
