import { expect, test as base } from '@playwright/test';

const test = base.extend({
  page: async ({ page }, runTest) => {
    const violations: string[] = [];
    page.on('console', message => {
      if (message.type() === 'error' && /Content Security Policy/i.test(message.text())) {
        violations.push(message.text());
      }
    });
    await runTest(page);
    expect(violations, 'Browser content security policy violations').toEqual([]);
  },
});

test('opens the reader with an empty local library', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'All PDFs' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Choose a PDF' })).toBeEnabled();
  await expect(page.getByText('What are you reading first?')).toBeVisible();
});

test('renders both pages of a local PDF with the deployed worker', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Add PDFs').setInputFiles('tests/fixtures/two-page.pdf');
  await page.getByRole('button',{name:'Add and read'}).click();
  await expect(page.getByText('Page one of the fixture.', { exact: true }).first()).toBeVisible();
  await expect(page.locator('canvas').first()).toBeVisible();
  await page.getByLabel('Next page').click();
  await expect(page.getByText('Page two of the fixture.')).toBeVisible();
});
