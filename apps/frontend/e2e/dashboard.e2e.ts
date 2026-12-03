import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { companies, dashboard } from '../src/stories/fixtures';

async function mockApi(page: Page, options: { failDashboard?: boolean } = {}) {
  let active = false;
  await page.route('**/api/companies', (route) => route.fulfill({ json: companies }));
  await page.route('**/api/companies/*/dashboard', (route) => {
    if (options.failDashboard) return route.fulfill({ status: 500, json: { error: 'boom' } });
    const id = Number(new URL(route.request().url()).pathname.split('/')[3]);
    return route.fulfill({
      json: { ...dashboard, id, name: companies.find((c) => c.id === id)?.name, cardActive: active },
    });
  });
  await page.route('**/api/companies/*/card/activate', (route) => {
    active = true;
    return route.fulfill({ json: { active: true } });
  });
}

test('shows the dashboard and expands transactions', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');

  await expect(page.getByText('Invoice due 28 Dec 2026')).toBeVisible();
  await expect(page.getByText('Adobe')).toBeVisible();
  await expect(page.getByText('Notion')).toBeHidden();

  await page.getByRole('button', { name: 'View 1 more transactions' }).click();
  await expect(page.getByText('Notion')).toBeVisible();
  await page.getByRole('button', { name: 'Show latest transactions' }).click();
  await expect(page.getByText('Notion')).toBeHidden();
});

test('activates the demo card', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');

  await page.getByRole('button', { name: 'Activate demo card' }).click();
  await expect(page.getByRole('button', { name: 'Card activated' })).toBeDisabled();
});

test('switches company', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');
  await expect(page.getByText('Company AB', { exact: true }).last()).toBeVisible();

  await page.getByLabel('Select company').selectOption({ label: 'Second Company AB' });
  await expect(page.getByText('Second Company AB', { exact: true }).last()).toBeVisible();
});

test('toggles and persists dark mode', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');

  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('shows an error when the API fails', async ({ page }) => {
  await mockApi(page, { failDashboard: true });
  await page.goto('/');

  await expect(page.getByRole('alert')).toContainText('Could not load your dashboard');
});
