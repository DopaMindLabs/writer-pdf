import { test, expect, type Page } from '@playwright/test';

/** The colour someone sees at one point of the screen. */
const colourAt = async (page: Page, x: number, y: number) => {
  const shot = await page.screenshot({ clip: { x, y, width: 1, height: 1 } });
  return page.evaluate(
    async (bytes) => {
      const image = await createImageBitmap(new Blob([new Uint8Array(bytes)]));
      const context = new OffscreenCanvas(1, 1).getContext('2d');
      context?.drawImage(image, 0, 0);
      const [red = 0, green = 0, blue = 0] = context?.getImageData(0, 0, 1, 1).data ?? [];
      return `#${[red, green, blue].map((part) => part.toString(16).padStart(2, '0')).join('')}`;
    },
    [...shot],
  );
};

test('opens, navigates, highlights, reopens offline and removes a PDF', async ({ page, context }) => {
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/two-page.pdf');
  await page.getByRole('button', { name: 'Add and read' }).click();
  const line = page.getByText('Page one of the fixture.', { exact: true }).first();
  await expect(line).toBeVisible();
  // Embedding applications may set an opaque foreground on all selections.
  await page.addStyleTag({ content: '::selection { color: white; }' });
  await line.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
  });
  const colour = await line.evaluate((el) => getComputedStyle(el, '::selection').color);
  expect(colour).toBe('rgba(0, 0, 0, 0)');
  await page.getByRole('button', { name: 'Highlight, Key idea' }).click();
  await expect(page.locator('[data-highlight-id]')).toBeVisible();
  await page.getByLabel('Zoom in').click();
  await expect(page.getByText('110%')).toBeVisible();
  await page.getByLabel('Next page').click();
  await expect(page.getByText('Page two of the fixture.')).toBeVisible();
  await page.reload();
  await context.setOffline(true);
  await page.getByRole('button', { name: /^two-page.pdf/ }).click();
  await expect(page.locator('[data-highlight-id]')).toBeVisible();
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await page.getByLabel('Library').click();
  await page.getByRole('button', { name: /^two-page.pdf/ }).click();
  await expect(page.locator('[data-highlight-id]')).toBeVisible();
  await page.getByLabel('Remove highlight').click();
  await expect(page.locator('[data-highlight-id]')).toHaveCount(0);
  await page.getByLabel('Library').click();

  await page.getByRole('button', { name: 'More for two-page.pdf' }).click();
  await page.getByRole('button', { name: 'Remove', exact: true }).click();
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByRole('button', { name: 'More for two-page.pdf' })).toBeVisible();
  await page.getByRole('button', { name: 'More for two-page.pdf' }).click();
  await page.getByRole('button', { name: 'Remove', exact: true }).click();
  await expect(page.getByRole('button', { name: /^two-page.pdf/ })).toHaveCount(0);
});
test('rejects invalid files without adding to library', async ({ page }) => {
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/corrupt.pdf');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.reload();
  await expect(page.getByText('corrupt.pdf')).toHaveCount(0);
});

test('rejects a renamed non-PDF and accepts a valid retry', async ({ page }) => {
  await page.goto('/');
  const chooser = page.locator('input[type=file]').first();
  await chooser.setInputFiles({
    name: 'invalid.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('invalid'),
  });
  await expect(page.getByRole('alert')).toBeVisible();
  await chooser.setInputFiles('tests/fixtures/two-page.pdf');
  await page.getByRole('button', { name: 'Add and read' }).click();
  await expect(page.getByText('Page one of the fixture.')).toBeVisible();
});
test('reviews a batch, searches body text and compares two papers independently', async ({ page }) => {
  await page.goto('/');
  const raw = (await import('node:fs')).readFileSync('tests/fixtures/two-page.pdf');
  const files = ['One', 'Two'].map((name) => ({
    name: name + '.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.concat([raw, Buffer.from('\n%' + name)]),
  }));
  await page.getByLabel('Add PDFs', { exact: true }).setInputFiles(files);
  await page.getByRole('button', { name: 'Add 2 PDFs' }).click();
  await page.getByLabel('Search every PDF').fill('fixture');
  await page.getByRole('button', { name: /^One.pdf/ }).click();
  await page.getByRole('button', { name: 'More', exact: true }).click();
  await page.getByRole('button', { name: 'Open beside Two.pdf' }).click();
  await expect(page.getByTestId('pdf-viewer')).toHaveCount(2);
  await page.getByRole('separator').press('ArrowRight');
  await expect(page.getByRole('separator')).toHaveAttribute('aria-valuenow', '55');
  await page.getByRole('button', { name: 'Swap sides' }).click();
  await expect(page.getByTestId('pdf-viewer').first()).toHaveAttribute('aria-label', 'Two.pdf');
});

test('phone settings keep Zotero optional and a local paper fits the reader', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Settings').click();
  await button('Zotero').click();
  await expect(button('Connect with Zotero')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await button('Back to library').click();
  await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/two-page.pdf');
  await button('Add and read').click();
  const pdf = page.getByTestId('pdf-page').first();
  await expect(pdf.locator('canvas')).toBeVisible();
  await expect.poll(() => pdf.evaluate((el) => el.getBoundingClientRect().right)).toBeLessThanOrEqual(390);
  await expect(page.getByRole('button', { name: 'Close panel' })).toHaveCount(0);
  await button('Library').click();
  await button('Settings').click();
  await button('Library and backup').click();
  const download = page.waitForEvent('download');
  await button('Back up now').click();
  const saved = await download;
  expect(saved.suggestedFilename()).toMatch(/\.zip$/);
  expect(await saved.failure()).toBeNull();
});

test('clearing a library search returns focus to the search field', async ({ page }) => {
  await page.goto('/');
  const search = page.getByRole('searchbox', { name: 'Search every PDF' });
  await search.fill('climate');
  await search.press('Tab');
  const clear = page.getByRole('button', { name: 'Clear search' });
  await expect(clear).toBeFocused();
  await clear.press('Enter');
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
  await expect(clear).toHaveCount(0);
});

for (const [name, paper] of [
  ['White', '#ffffff'],
  ['Cream', '#fbf6ea'],
  ['Grey', '#ececec'],
  ['Dark', '#1a1a1a'],
] as const) {
  test(`a highlight stays pale on ${name.toLowerCase()} paper`, async ({ page }) => {
    await page.goto('/');
    await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/two-page.pdf');
    await page.getByRole('button', { name: 'Add and read' }).click();
    const line = page.getByText('Page one of the fixture.', { exact: true }).first();
    await line.selectText();
    await line.dispatchEvent('pointerup');
    await page.getByRole('button', { name: 'Highlight, Key idea' }).click();
    await page.getByRole('button', { name: 'Reading look' }).click();
    await page.getByRole('button', { name, exact: true }).click();
    const box = await page.locator('[data-highlight-id]').boundingBox();
    if (!box) throw new Error('The highlight is not on screen');
    await expect.poll(() => colourAt(page, box.x + 1, box.y + 1)).toBe('#fff3a8');
    expect(await colourAt(page, box.x + 1, box.y + box.height + 20)).toBe(paper);
  });
}

test('asks for the password of a locked PDF and opens it', async ({ page }) => {
  await page.goto('/');
  const files = page.locator('input[type=file]').first();
  await files.setInputFiles('tests/fixtures/password.pdf');
  const dialog = page.getByRole('dialog', { name: 'This PDF needs a password' });
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('alert')).toBeVisible();
  await files.setInputFiles('tests/fixtures/password.pdf');
  const password = dialog.getByLabel('Password');
  await expect(password).toBeFocused();
  await expect(password).toHaveAttribute('type', 'password');
  await password.fill('reading');
  await password.press('Enter');
  await page.getByRole('button', { name: 'Add and read' }).click();
  await expect(page.getByText('Page one of the fixture.').first()).toBeVisible();
});
