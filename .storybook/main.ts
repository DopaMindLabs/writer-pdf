import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  // Served at the paths they have in the repository, so the links inside a screen work here too.
  staticDirs: [
    { from: '../docs/screens', to: '/docs/screens' },
    ...['geist', 'source-serif-4', 'caveat'].map((font) => ({
      from: `../node_modules/@fontsource/${font}/files`,
      to: `/node_modules/@fontsource/${font}/files`,
    })),
  ],
  storySorts: [
    {
      order: [
        'Guides',
        [
          'Start here',
          'Functional spec',
          'Design guide',
          'Zotero functional spec',
          'Zotero spec',
          'Zotero setup',
        ],
        'Screens',
        [
          'Library and search',
          'Adding, removing and empty',
          'Reading',
          'Highlights and citing',
          'Focus',
          'Settings',
          'Tablet',
          'Phone',
          'Zotero',
          [
            'Connect',
            'Choose papers',
            'Add a PDF',
            'Read and edit',
            'Waiting changes',
            'Remove and recover',
          ],
        ],
        'Library',
        'Reading',
        'Settings',
        'Parts',
        'Shared with Writer',
      ],
    },
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      resolve: {
        alias: [{ find: /^@\//, replacement: fileURLToPath(new URL('../src/', import.meta.url)) }],
      },
    }),
};

export default config;
