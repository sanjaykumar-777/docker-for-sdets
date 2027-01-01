import { test, expect } from '@playwright/test';

test('seeded user is visible in Adminer', async ({ page }) => {
  await page.goto('/');
  await page.fill('input[name="auth[server]"]', 'db');
  await page.fill('input[name="auth[username]"]', 'root');
  await page.fill('input[name="auth[password]"]', process.env.DB_PASSWORD ?? '');
  await page.fill('input[name="auth[db]"]', 'shop');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('link', { name: 'users', exact: true }).first()).toBeVisible();
  await page.goto('/?server=db&username=root&db=shop&select=users');
  await expect(page.getByText('Asha', { exact: true })).toBeVisible();
});
