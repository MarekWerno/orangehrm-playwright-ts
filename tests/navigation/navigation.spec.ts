import { test, expect } from '@playwright/test';
import { NavigationPage } from '../../pages/NavigationPage';

// 1. Scoped ONLY to this describe block: starts completely logged out
test.describe('Navigation test cases', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    test('TC-04: Display **About** modal from user profile dropdown', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.openProfileDropdown();
        await navigationPage.aboutMenuItem.click();

        await expect(page.getByRole('dialog').getByText('About')).toBeVisible();
    });

    test('TC-05: Display **Support** modal from user profile dropdown', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.openProfileDropdown();
        await navigationPage.supportMenuItem.click();

        await expect(page.getByText('Customer Support')).toBeVisible();
    });

    test('TC-06: Display **Change Password** modal from user profile dropdown', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.openProfileDropdown();
        await navigationPage.changePasswordMenuItem.click();

        await expect(page.getByText('Update Password')).toBeVisible();
    });
});