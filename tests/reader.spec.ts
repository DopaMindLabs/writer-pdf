import { test, expect } from '@playwright/test';

test('opens, navigates, highlights, reopens offline and removes a PDF', async ({
  page,
  context,
}) => {
  await page.goto('/');
  await page.locator('input').setInputFiles('tests/fixtures/two-page.pdf');
  const line = page
    .getByText('Page one of the fixture.', { exact: true })
    .first();
  await expect(line).toBeVisible();
  // Embedding applications may set an opaque foreground on all selections.
  await page.addStyleTag({ content: '::selection { color: white; }' });
  await line.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    window.getSelection()?.addRange(range);
    el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
  });
  const colour = await line.evaluate((el) => getComputedStyle(el, '::selection').color);
  expect(colour).toBe('rgba(0, 0, 0, 0)');
  await page.getByRole('button', { name: 'Highlight selection' }).click();
  await expect(page.locator('[data-highlight-id]')).toBeVisible();
  await page.getByLabel('Zoom in').click();
  await expect(page.getByText('110%')).toBeVisible();
  await page.getByLabel('Next page').click();
  await expect(page.getByText('Page two of the fixture.')).toBeVisible();
  await page.reload();
  await context.setOffline(true);
  await page.getByRole('button', { name: 'two-page.pdf', exact: true }).click();
  await expect(page.locator('[data-highlight-id]')).toBeVisible();
  await page.getByLabel('Remove highlight').click();
  await expect(page.locator('[data-highlight-id]')).toHaveCount(0);
  await page.getByLabel('Back to library').click();

  await page.getByRole('button', { name: 'Remove two-page.pdf' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Remove two-page.pdf' }).click();
  await page.getByRole('button', { name: 'Remove PDF' }).click();
  await expect(
    page.getByRole('button', { name: 'two-page.pdf', exact: true }),
  ).toHaveCount(0);
});
test('rejects invalid files without adding to library', async ({ page }) => {
  await page.goto('/');
  await page.locator('input').setInputFiles('tests/fixtures/corrupt.pdf');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.reload();
  await expect(page.getByText('corrupt.pdf')).toHaveCount(0);
});

test('rejects a renamed non-PDF and accepts a valid retry', async ({
  page,
}) => {
  await page.goto('/');
  const chooser = page.locator('input');
  await chooser.setInputFiles({
    name: 'invalid.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('invalid'),
  });
  await expect(page.getByRole('alert')).toBeVisible();
  await chooser.setInputFiles('tests/fixtures/two-page.pdf');
  await expect(page.getByText('Page one of the fixture.')).toBeVisible();
});
