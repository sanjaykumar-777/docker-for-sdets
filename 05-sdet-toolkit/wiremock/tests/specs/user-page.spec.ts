import { test, expect } from '@playwright/test';

test('shows the user name', async ({ page }) => {
  await page.goto('/?user=1');
  await expect(page.locator('#result')).toHaveText('Name: Asha');
});

test('shows "User not found" for an unknown user', async ({ page }) => {
  await page.goto('/?user=99');
  await expect(page.locator('#result')).toHaveText('User not found');
});

test('shows an error message when the API fails', async ({ page }) => {
  await page.goto('/?user=error');
  await expect(page.locator('#result')).toHaveText('Something went wrong');
});

test('shows "Loading..." until a slow API responds', async ({ page }) => {
  await page.goto('/?user=slow');
  await expect(page.locator('#result')).toHaveText('Loading...');
  // The mock waits 3 seconds, which fits in the default 5-second expect timeout.
  await expect(page.locator('#result')).toHaveText('Name: Ravi');
});
