import { expect, test, type Page } from '@playwright/test';

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await expect(page.locator('#storybook-root > [data-theme]')).toBeVisible();
};

const colourNames = (page: Page) =>
  page
    .getByRole('textbox', { name: /^Name of colour/ })
    .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));

test('adding several counts only the PDFs that are ready', async ({ page }) => {
  await open(page, 'library-add-several--two-need-a-choice');
  await expect(page.getByRole('button', { name: 'Add 2 PDFs' })).toBeVisible();

  await page.getByRole('button', { name: 'Enter password: Exam papers' }).click();
  await expect(page.getByRole('button', { name: 'Add 3 PDFs' })).toBeVisible();

  await page.getByRole('button', { name: 'Leave out Course reader' }).click();
  await page.getByRole('button', { name: 'Leave out Uneven ground' }).click();
  await expect(page.getByRole('button', { name: 'Add 1 PDF', exact: true })).toBeVisible();
});

test('highlight colours move with the arrow keys and keep focus', async ({ page }) => {
  await open(page, 'settings-highlights--default');
  const handle = page.getByRole('button', { name: 'Move Key idea' });
  await handle.focus();
  await page.keyboard.press('ArrowDown');
  await expect(handle).toBeFocused();
  await page.keyboard.press('ArrowDown');
  expect(await colourNames(page)).toEqual([
    'Method',
    'Evidence',
    'Key idea',
    'Question',
    'To cite',
  ]);
});

test('highlight colours can be taken off, added and renamed', async ({ page }) => {
  await open(page, 'settings-highlights--default');
  const add = page.getByRole('button', { name: 'Add a colour' });
  await expect(add).toBeHidden();

  await page.getByRole('button', { name: 'Take Question off' }).click();
  await add.click();
  await expect(add).toBeHidden();
  await page.getByRole('textbox', { name: 'Name of colour 5' }).fill('Disagree');
  expect(await colourNames(page)).toEqual([
    'Key idea',
    'Method',
    'Evidence',
    'To cite',
    'Disagree',
  ]);
});

test('find goes round from the last result to the first', async ({ page }) => {
  await open(page, 'reading-find--found');
  const place = page.getByRole('status');
  await page.getByRole('button', { name: 'Previous result' }).click();
  await expect(place).toHaveText('4 of 4');
  await page.getByRole('button', { name: 'Next result' }).click();
  await expect(place).toHaveText('1 of 4');
});

test('the highlights panel shows one colour at a time', async ({ page }) => {
  await open(page, 'reading-highlights-and-notes--panel');
  await expect(page.getByRole('heading', { name: 'Page 27' })).toBeVisible();
  await page.getByRole('button', { name: 'Method' }).click();
  await expect(page.getByRole('heading', { name: 'Page 27' })).toBeHidden();
  await expect(page.getByText('A model of this kind')).toBeVisible();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Page 27' })).toBeVisible();
});

test('settings search keeps only the matching sections', async ({ page }) => {
  await open(page, 'settings-side-list--all');
  await page.getByRole('searchbox', { name: 'Search settings' }).fill('foc');
  await expect(page.getByRole('button', { name: 'Focus' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Appearance' })).toBeHidden();
});

test('the slider and switches work from the keyboard', async ({ page }) => {
  await open(page, 'settings-reading--default');
  const size = page.getByRole('slider', { name: 'Text size' });
  await size.focus();
  await page.keyboard.press('ArrowRight');
  await expect(size).toHaveValue('17');

  const trim = page.getByRole('switch', { name: 'Trim wide margins' });
  await trim.focus();
  await page.keyboard.press('Space');
  await expect(trim).toBeChecked();
});

test('bookmarking keeps the active reader panel open', async ({ page }) => {
  await open(page, 'reading-top-bar--highlights-open');
  const bookmark = page.getByRole('button', { name: 'Bookmark this page' });
  await bookmark.click();
  await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Highlights and notes' })).toHaveAttribute(
    'aria-pressed', 'true',
  );
  await bookmark.click();
  await expect(bookmark).toHaveAttribute('aria-pressed', 'false');
});

test('find highlights literal matches at the original text offsets', async ({ page }) => {
  await open(page, 'reading-find--literal-match');
  await expect(page.locator('#storybook-root li b')).toHaveText(['PDF.', 'pdf.']);
});

test('export opens a panel and full screen leaves it open', async ({ page }) => {
  await open(page, 'reading-top-bar--reading');
  const panel = page.getByRole('button', { name: 'Export' });
  await panel.click();
  await expect(panel).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Full screen' }).click();
  await expect(panel).toHaveAttribute('aria-pressed', 'true');
  await panel.click();
  await expect(panel).toHaveAttribute('aria-pressed', 'false');
});

test('the last highlight colour remains available for marking', async ({ page }) => {
  await open(page, 'settings-highlights--default');
  for (const name of ['Method', 'Evidence', 'Question', 'To cite']) {
    await page.getByRole('button', { name: 'Take ' + name + ' off' }).click();
  }
  await expect(page.getByRole('button', { name: 'Take Key idea off' })).toBeDisabled();
});
