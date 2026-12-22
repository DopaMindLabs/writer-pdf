import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/400-italic.css';
import '@fontsource/source-serif-4/500.css';
import type { Decorator, Preview } from '@storybook/react-vite';
import './preview.css';

const themes = [
  { value: 'light', title: 'Light' },
  { value: 'dark', title: 'Dark' },
  { value: 'hc-light', title: 'High contrast light' },
  { value: 'hc-dark', title: 'High contrast dark' },
];

const withTheme: Decorator = (Story, { globals, parameters }) => (
  <div
    data-theme={String(globals.theme)}
    className={`bg-paper font-sans text-ink ${parameters.layout === 'fullscreen' ? '' : 'p-6'}`}
  >
    <Story />
  </div>
);

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    options: {
      storySort: {
        order: ['Library', 'Reading', 'Settings', 'Parts', 'Shared with Writer'],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: themes, dynamicTitle: true },
    },
  },
  decorators: [withTheme],
};

export default preview;
