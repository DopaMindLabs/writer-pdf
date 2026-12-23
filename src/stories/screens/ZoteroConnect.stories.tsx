import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Connect',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ZoteroNotConnected: Story = {
  name: 'Zotero, not connected',
  args: { file: 'zotero-not-connected' },
};
export const ConnectingStepByStep: Story = {
  name: 'Connecting, step by step',
  args: { file: 'connecting-step-by-step', width: 960, height: 560 },
};
export const WhenConnectingDoesntWork: Story = {
  name: 'When connecting doesn’t work',
  args: { file: 'when-connecting-doesnt-work', width: 960, height: 520 },
};
export const UseZoteroDesktop: Story = {
  name: 'Use Zotero Desktop',
  args: { file: 'use-zotero-desktop', width: 560, height: 420 },
};
export const ZoteroDesktopWhenItIsntReady: Story = {
  name: 'Zotero Desktop, when it isn’t ready',
  args: { file: 'zotero-desktop-when-it-isnt-ready', width: 960, height: 470 },
};
export const ADifferentAccount: Story = {
  name: 'A different account',
  args: { file: 'a-different-account', width: 960, height: 320 },
};
export const ZoteroConnected: Story = {
  name: 'Zotero, connected',
  args: { file: 'zotero-connected' },
};
export const ZoteroDesktopReadOnly: Story = {
  name: 'Zotero Desktop, read only',
  args: { file: 'zotero-desktop-read-only' },
};
export const TabletZoteroConnected: Story = {
  name: 'Tablet, Zotero connected',
  args: { file: 'tablet-zotero-connected', width: 1194, height: 834 },
};
export const PhoneZoteroNotConnected: Story = {
  name: 'Phone, Zotero not connected',
  args: { file: 'phone-zotero-not-connected', width: 390, height: 844 },
};
export const PhoneBringBackTheCode: Story = {
  name: 'Phone, bring back the code',
  args: { file: 'phone-bring-back-the-code', width: 390, height: 844 },
};
export const PhoneZoteroConnected: Story = {
  name: 'Phone, Zotero connected',
  args: { file: 'phone-zotero-connected', width: 390, height: 844 },
};
