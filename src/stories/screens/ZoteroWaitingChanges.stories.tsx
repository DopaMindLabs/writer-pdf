import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Waiting changes',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ChangesWaitingOffline: Story = {
  name: 'Changes waiting, offline',
  args: { file: 'changes-waiting-offline' },
};
export const WhatTheZoteroStatusSays: Story = {
  name: 'What the Zotero status says',
  args: { file: 'what-the-zotero-status-says', width: 1160, height: 560 },
};
export const EverythingWaitingForZotero: Story = {
  name: 'Everything waiting for Zotero',
  args: { file: 'everything-waiting-for-zotero' },
};
export const NothingWaiting: Story = { name: 'Nothing waiting', args: { file: 'nothing-waiting' } };
export const TwoVersionsChooseOne: Story = {
  name: 'Two versions, choose one',
  args: { file: 'two-versions-choose-one', width: 760, height: 440 },
};
export const DeletedInZoteroChangedHere: Story = {
  name: 'Deleted in Zotero, changed here',
  args: { file: 'deleted-in-zotero-changed-here', width: 620, height: 330 },
};
export const TabletTwoVersionsChooseOne: Story = {
  name: 'Tablet, two versions, choose one',
  args: { file: 'tablet-two-versions-choose-one', width: 1194, height: 834 },
};
export const TwoVersionsHighContrastLight: Story = {
  name: 'Two versions, high contrast light',
  args: { file: 'two-versions-high-contrast-light', width: 760, height: 440 },
};
export const WaitingForZoteroHighContrastDark: Story = {
  name: 'Waiting for Zotero, high contrast dark',
  args: { file: 'waiting-for-zotero-high-contrast-dark' },
};
export const PhoneWaitingForZotero: Story = {
  name: 'Phone, waiting for Zotero',
  args: { file: 'phone-waiting-for-zotero', width: 390, height: 844 },
};
export const PhoneTwoVersionsChooseOne: Story = {
  name: 'Phone, two versions, choose one',
  args: { file: 'phone-two-versions-choose-one', width: 390, height: 844 },
};
