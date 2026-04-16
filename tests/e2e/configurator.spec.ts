import { expect, test } from '@playwright/test';

const appPath = process.env.PLAYWRIGHT_APP_PATH ?? '/';

test('core configurator flow', async ({ page }) => {
  await page.goto(appPath);

  await expect(page.getByTestId('compatibility-status')).toContainText('Compatible');

  await page.getByTestId('female-standard-select').selectOption('Rc');
  await page.getByTestId('male-standard-select').selectOption('R');
  await expect(page.getByTestId('compatibility-status')).toContainText('Compatible');

  await page.getByTestId('male-standard-select').selectOption('G');
  await page.getByTestId('female-standard-select').selectOption('G');
  await expect(page.getByTestId('compatibility-status')).toContainText('Compatible with caution');

  await page.getByTestId('male-standard-select').selectOption('NPT');
  await page.getByTestId('female-standard-select').selectOption('G');
  await expect(page.getByTestId('compatibility-status')).toContainText('Incompatible');

  await page.getByRole('button', { name: 'ru' }).click();
  await expect(page.getByText('Инженерная справка')).toBeVisible();

  await page.getByRole('button', { name: 'R to Rc' }).click();
  await expect(page.getByText('R 1/2" → Rc 1/2"')).toBeVisible();
  await expect(page.getByTestId('compatibility-status')).toContainText('Совместимо');
});
