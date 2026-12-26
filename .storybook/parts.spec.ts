import { expect, test, type Page } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Eraser, Highlighter, MessageSquarePlus, PenLine, Redo2, SquareDashed, TextCursor, Underline, Undo2,
} from '@dopamindlabs/writer-ui/icons';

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

test('Zotero settings sync outstanding changes and disconnect', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-settings--pending');
  await expect(page.getByText('2 pending')).toBeVisible();
  await page.getByRole('button', { name: 'Sync now' }).click();
  await expect(page.getByText('0 pending')).toBeVisible();
  await page.getByRole('button', { name: 'Disconnect' }).click();
  await expect(page.getByRole('button', { name: 'Connect with Zotero' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sync now' })).toHaveCount(0);
});

test('Zotero disconnect prevents reconnect until finished', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-settings--disconnecting');
  await expect(page.getByRole('status')).toContainText('Disconnecting');
  await expect(page.getByRole('button')).toHaveCount(0);
});

test('read-only Zotero references cannot be changed', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-paper--read-only');
  await page.getByText('Edit reference').click();
  await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toBeDisabled();
});

test('the reader surfaces a queue error and blocks edits', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-paper--queue-unavailable');
  await expect(page.getByRole('alert')).toContainText('Could not read pending edits');
  await page.getByText('Edit reference').click();
  await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toBeDisabled();
});

test('resolving a conflict with the remote title updates the paper', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-paper--conflict');
  await page.getByRole('button', { name: 'Use Zotero' }).click();
  await expect(page.getByRole('heading', { name: 'Patterns of motion in air' })).toBeVisible();
  await expect(page.getByText('Conflicting book')).toHaveCount(0);
});

test('keeping a local title returns the conflict to the queue', async ({ page }) => {
  await open(page, 'shared-with-writer-zotero-paper--conflict');
  await page.getByRole('button', { name: 'Keep mine' }).click();
  await expect(page.getByText('Pending edit')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Patterns of motion in water' })).toBeVisible();
});

test('the viewer opens a new file after a parse error and bounds keyboard requests', async ({ page }) => {
  await open(page, 'shared-with-writer-pdf-viewer--choose-file');
  const input = page.getByLabel('Choose a PDF');
  await input.setInputFiles('tests/fixtures/corrupt.pdf');
  await expect(page.getByRole('alert')).toContainText('Unable to read PDF');
  await input.setInputFiles('tests/fixtures/two-page.pdf');
  await expect(page.getByText('Page one of the fixture.').first()).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
  const viewer = page.getByTestId('pdf-scroll');
  const requested = page.locator('output');
  await viewer.press('ArrowLeft');
  await expect(requested).toHaveText('Page 1');
  await viewer.press('ArrowRight');
  await expect(requested).toHaveText('Page 2');
  await viewer.press('ArrowRight');
  await expect(requested).toHaveText('Page 2');
});

test('each marking tool shows the correct Writer UI icon', async ({ page }) => {
  await open(page, 'reading-marking-tools--desktop');
  const toolbar = page.getByRole('toolbar', { name: 'Marking tools' });
  const tools = [
    ['Select text', TextCursor],
    ['Highlight', Highlighter],
    ['Underline', Underline],
    ['Add note', MessageSquarePlus],
    ['Box a figure', SquareDashed],
    ['Pen', PenLine],
    ['Eraser', Eraser],
    ['Undo', Undo2],
    ['Redo', Redo2],
  ] as const;
  for (const [name, Glyph] of tools) {
    const icon = toolbar.getByRole('button', { name, exact: true }).locator('svg');
    await expect(icon).toBeVisible();
    const expected = await page.evaluate((markup) => {
      const doc = new DOMParser().parseFromString(markup, 'text/html');
      return doc.querySelector('svg')?.innerHTML;
    }, renderToStaticMarkup(createElement(Glyph)));
    expect(await icon.innerHTML(), name).toBe(expected);
  }
});

test('marking tools keep keyboard selection separate from undo and redo', async ({ page }) => {
  await open(page, 'reading-marking-tools--tablet');
  const toolbar = page.getByRole('toolbar', { name: 'Marking tools' });
  const button = (name: string) => toolbar.getByRole('button', { name, exact: true });
  await expect(button('Select text')).toHaveAttribute('aria-pressed', 'true');
  await button('Add note').press('Space');
  await expect(button('Add note')).toBeFocused();
  await expect(button('Add note')).toHaveAttribute('aria-pressed', 'true');
  await expect(button('Select text')).toHaveAttribute('aria-pressed', 'false');
  for (const name of ['Undo', 'Redo']) {
    await expect(button(name)).not.toHaveAttribute('aria-pressed');
  }
});

test('a hidden tool stays available for keyboard reordering', async ({ page }) => {
  await open(page, 'settings-buttons--default');
  const note = page.getByRole('switch', { name: 'Show Add note' });
  await expect(note).toHaveText('Add note');
  await expect(note).toBeChecked();
  await note.press('Space');
  await expect(note).not.toBeChecked();
  await expect(note).toBeFocused();
  const move = page.getByRole('button', { name: 'Move Add note' });
  await move.press('ArrowUp');
  await expect(move).toBeFocused();
  await expect(note).not.toBeChecked();
  const tools = page.getByRole('list', { name: 'Tools' });
  await expect(tools.getByRole('switch').nth(2)).toHaveAccessibleName('Show Add note');
});
