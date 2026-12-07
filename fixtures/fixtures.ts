import { test as base } from '@playwright/test';
import { NavigationPage } from '../pages/NavigationPage';
import { LoginPage } from '../pages/LoginPage';

type NavigationFixtures = {
  navigationPage: NavigationPage;
};

type LoginFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<NavigationFixtures & LoginFixtures>({
    navigationPage: async ({ page }, use) => {
        await page.goto('/web/index.php/dashboard/index');
        const navigationPage = new NavigationPage(page);
        await use(navigationPage);
    },
    loginPage: async ({ page }, use) => {
        await page.goto('/web/index.php/auth/login');
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
});

export { expect } from '@playwright/test';