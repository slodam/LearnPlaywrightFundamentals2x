import { test, expect, FrameLocator, Locator } from '@playwright/test';

test('Hover the addon menu and select wifi', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/widgets/hover-menu');
    await page.getByText('Add-ons', { exact: true }).hover();

    const allSubMenu: Locator[] = await page.locator('.submenu-item').all();
    for (const subMenu of allSubMenu) {

        console.log(await subMenu.getAttribute('role'), ': ', await subMenu.getAttribute('name'));
    }

    await page.getByText('Wi-Fi', { exact: true }).click();

    await page.pause();
});