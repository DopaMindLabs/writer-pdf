import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

interface StoryIndex {
  entries: Record<string, { id: string; title: string; name: string; type: string }>;
}

const files = readdirSync('docs/screens').filter((file) => file.endsWith('.html'));
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as StoryIndex;
const stories = Object.values(index.entries).filter((entry) => entry.title.startsWith('Screens/'));

test('there is one story for each screen file', () => {
  expect(files.length).toBeGreaterThan(0);
  expect(stories).toHaveLength(files.length);
});

for (const { id, title, name } of stories) {
  test(`${title}, ${name}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('response', (response) => {
      if (!response.ok()) problems.push(`${response.status()} ${response.url()}`);
    });

    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    const screen = page.frameLocator('#storybook-root iframe').locator('body > .tk');
    await expect(screen).toBeVisible();

    const links = await screen
      .locator('a[href]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
    // "#" marks something to press that has no screen of its own yet.
    expect(links.filter((link) => link !== '#' && !files.includes(link))).toEqual([]);

    expect(problems).toEqual([]);
  });
}
