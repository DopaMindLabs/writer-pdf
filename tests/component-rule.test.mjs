import assert from 'node:assert/strict';
import test from 'node:test';
import { Linter } from 'eslint';
import { componentRule } from '../scripts/component-rule.mjs';

const lint = (source, filename = 'Panel.tsx') =>
  new Linter()
    .verify(
      source,
      {
        files: ['**/*.tsx'],
        languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
        plugins: { writer: { rules: { component: componentRule } } },
        rules: { 'writer/component': 'error' },
      },
      { filename },
    )
    .map((message) => message.messageId);

test('components live in their own named files', () => {
  const panel = 'export const Panel = () => <section />;';
  assert.deepEqual(lint(panel), []);
  assert.deepEqual(lint(panel, 'Other.tsx'), ['filename']);
  assert.deepEqual(lint(panel + 'const Child = memo(() => <div />);'), ['separate']);
  assert.deepEqual(lint(panel + 'function Extra() {return <p />;}'), ['separate']);
});

test('stories may compose imported components and export several examples', () => {
  const stories = 'export const Open = {render: () => <Panel />}; export const Closed = {args: {open:false}};';
  assert.deepEqual(lint(stories, 'Panel.stories.tsx'), []);
});

test('a default export cannot hide an extra anonymous component', () => {
  assert.deepEqual(lint('export default () => <div />;'), ['anonymous']);
  assert.deepEqual(lint('const Panel = () => <main/>; export default memo(() => <div />);'), ['anonymous']);
  assert.deepEqual(lint('export default function Panel() { return <section />; }'), []);
});
