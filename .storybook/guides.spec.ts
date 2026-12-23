import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

interface StoryIndex {
  entries: Record<string, unknown>;
}

const GUIDES = ['design-guide', 'functional-spec', 'zotero-spec'];
const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as StoryIndex;

for (const guide of GUIDES) {
  const text = readFileSync(`docs/${guide}.md`, 'utf8');

  test(`${guide}: links lead to files on GitHub`, () => {
    const files = [...text.matchAll(/\]\(\.\/([^)]+)\)/g)].map(([, file]) => file ?? '');
    expect(files.length).toBeGreaterThan(0);
    expect(files.filter((file) => !existsSync(`docs/${file}`))).toEqual([]);
  });

  test(`${guide}: links lead to stories in Storybook`, async ({ page }) => {
    await page.goto(`/iframe.html?id=guides-${guide}--docs&viewMode=docs`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const links = await page
      .locator('.sbdocs-content a[href]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
    const targets = links
      .filter((link) => !/^(https:|#)/.test(link))
      .map((link) => /\?path=\/(?:story|docs)\/([\w-]+)$/.exec(link)?.[1] ?? link);
    expect(targets.length).toBeGreaterThan(0);
    expect(targets.filter((target) => !(target in entries))).toEqual([]);
  });
}

test('the two specs name every screen', () => {
  const spec = ['functional-spec', 'zotero-spec']
    .map((name) => readFileSync(`docs/${name}.md`, 'utf8'))
    .join('\n');
  const screens = readdirSync('docs/screens').filter((file) => file.endsWith('.html'));
  expect(screens.filter((file) => !spec.includes(`./screens/${file})`))).toEqual([]);
});
