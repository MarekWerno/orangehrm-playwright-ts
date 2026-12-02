import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const adminFile = 'playwright/.auth/admin.json';

setup('authenticate as OrangeHRM Admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  await page.context().storageState({ path: adminFile });
});
