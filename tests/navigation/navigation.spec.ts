import { test, expect } from '../../fixtures/fixtures';

test.describe('Navigation test cases', () => {

    test('TC-04: Display **About** modal from user profile dropdown', async ({ page, navigationPage }) => {
        await navigationPage.selectAboutMenuItem();
        await expect(page.getByRole('dialog').getByText('About')).toBeVisible();
    });

    test('TC-05: Display **Support** modal from user profile dropdown', async ({ page, navigationPage }) => {
        await navigationPage.selectSupportMenuItem();
        await expect(page.getByText('Customer Support')).toBeVisible();
    });

    test('TC-06: Display **Change Password** modal from user profile dropdown', async ({ page, navigationPage }) => {
        await navigationPage.selectChangePasswordMenuItem();
        await expect(page.getByText('Update Password')).toBeVisible();
    });
});