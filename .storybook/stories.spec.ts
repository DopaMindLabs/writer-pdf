import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

interface StoryIndex {
  entries: Record<string, { id: string; title: string; name: string; type: string }>;
}

const THEMES = ['light', 'dark', 'hc-light', 'hc-dark'];
const WCAG_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as StoryIndex;
const stories = Object.values(index.entries).filter(
  (entry) => entry.type === 'story' && !entry.title.startsWith('Screens/'),
);

for (const { id, title, name } of stories) {
  test(`${title}, ${name}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) problems.push(message.text());
    });

    // The accessibility panel checks on its own, and two checks can't run at once.
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`);
    const story = page.locator('#storybook-root > [data-theme]');
    await expect(story).toBeVisible();

    const capitals = await story.evaluate((element) =>
      [...element.querySelectorAll('*')]
        .filter((part) => getComputedStyle(part).textTransform === 'uppercase')
        .map((part) => part.textContent),
    );
    expect(capitals, 'text is in sentence case').toEqual([]);

    for (const theme of THEMES) {
      // Colours fade over to the new theme. Halfway through, they belong to neither.
      await story.evaluate(async (element, value) => {
        element.setAttribute('data-theme', value);
        await Promise.all(element.getAnimations({ subtree: true }).map(({ finished }) => finished));
      }, theme);
      const { violations } = await new AxeBuilder({ page }).withTags(WCAG_AA).analyze();
      const found = violations.map(
        (rule) => `${theme}: ${rule.id}: ${rule.nodes.map((node) => node.html).join(' | ')}`,
      );
      expect.soft(found).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}
