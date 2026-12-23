import { expect, test } from '@playwright/test';

test('invalid saved preferences cannot prevent the reader from opening', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('writer-pdf-preferences', JSON.stringify({ reading: null, highlights: { colours: [] } }));
  });
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/two-page.pdf');
  await page.getByRole('button', { name: 'Add and read' }).click();
  await expect(page.getByText('Page one of the fixture.').first()).toBeVisible();
});

test('a malformed library row is reported before the shelf tries to render it', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('writer-pdf-library');
        open.onupgradeneeded = () => open.result.createObjectStore('books');
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const tx = open.result.transaction('books', 'readwrite');
          tx.objectStore('books').put({ paper: { title: 'Broken' } }, 'broken');
          tx.oncomplete = () => {
            open.result.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
      }),
  );
  const messages: string[] = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    await dialog.dismiss();
  });
  await page.reload();
  await expect.poll(() => messages).toContain('Could not read the library.');
  await expect(page.locator('input[type=file]').first()).toBeAttached();
});

test('a rejected highlight retains its selection for a successful retry', async ({ page }) => {
  await page.goto('/');
  await page.locator('input[type=file]').first().setInputFiles('tests/fixtures/two-page.pdf');
  await page.getByRole('button', { name: 'Add and read' }).click();
  const line = page.getByText('Page one of the fixture.', { exact: true }).first();
  await expect(line).toBeVisible();
  await line.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
  });
  const button = page.getByRole('button', { name: 'Highlight, Key idea' });
  await expect(button).toBeVisible();
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...args: Parameters<typeof original>) {
      IDBObjectStore.prototype.put = original;
      throw new Error('Storage full');
    };
  });
  await button.click();
  await expect(page.getByRole('alert')).toContainText('Storage full');
  await button.click();
  await expect(page.locator('[data-highlight-id]')).toHaveCount(1);
  await expect(button).toHaveCount(0);
});
