import { test as setup , expect } from '../fixtures/fixtures';

const adminFile = 'playwright/.auth/admin.json';

setup('TC-01: Authenticate as OrangeHRM Admin', async ({ page , loginPage }) => {
  await loginPage.login('Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });

  await page.context().storageState({ path: adminFile });
});
