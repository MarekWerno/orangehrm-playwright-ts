import { test as base } from '@playwright/test';
import { NavigationPage } from '../pages/NavigationPage';

type NavigationFixtures = {
  navigationPage: NavigationPage;
};

export const test = base.extend<NavigationFixtures>({
    navigationPage: async ({ page }, use) => {
        await page.goto('/web/index.php/dashboard/index');
        const navigationPage = new NavigationPage(page);
        await use(navigationPage);
    }
});

export { expect } from '@playwright/test';