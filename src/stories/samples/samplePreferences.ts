import { MARKING_TOOLS } from '@/reading/markingToolList';
import { READER_ACTIONS } from '@/reading/readerPanels';
import type { ButtonPreferences } from '@/settings/ButtonSettings';
import type {
  AppearancePreferences,
  CitationPreferences,
  FocusPreferences,
  HighlightPreferences,
  LibraryPreferences,
  PenPreferences,
  ReadingPreferences,
} from '@/settings/settings.types';
import type { ShortcutGroup } from '@/settings/ShortcutSettings';
import { DEFAULT_COLOUR_NAMES } from '@/ui/highlightColour';

export const READING: ReadingPreferences = {
  pageColour: 'cream',
  movement: 'scroll',
  zoom: 'width',
  trimMargins: false,
  showHighlights: true,
  startAt: 'last',
  showContents: false,
  font: 'serif',
  textSize: 16,
  lineSpacing: 'wide',
};

export const HIGHLIGHTS: HighlightPreferences = {
  colours: DEFAULT_COLOUR_NAMES,
  highlightAtOnce: false,
  marksAtEdge: true,
  penMarks: 'show',
};

export const FOCUS: FocusPreferences = {
  read: 'section',
  minutes: '25',
  askQuestion: true,
  fade: true,
  mute: true,
  showTime: true,
  tools: ['highlight', 'note', 'undo'],
  askFound: true,
  remindBreak: true,
  sound: false,
};

export const CITATIONS: CitationPreferences = {
  style: 'harvard',
  quotationMarks: true,
  addCitation: true,
  addPage: true,
  saveAs: 'bibtex',
  fillDetails: true,
};

export const APPEARANCE: AppearancePreferences = {
  theme: 'light',
  matchDevice: false,
  controlSize: 'normal',
  lessMovement: false,
  underlineLinks: false,
  bolderOutline: false,
  language: 'en-GB',
};

export const PEN: PenPreferences = {
  penOnly: true,
  penButton: 'highlight',
  penDoubleTap: 'eraser',
  touchHold: 'choose',
  twoFingerTap: 'undo',
  threeFingerTap: 'redo',
  edgeTap: 'turn',
  hand: 'right',
};

export const LIBRARY: LibraryPreferences = {
  shelf: 'toRead',
  then: 'stay',
  keepRemoved: '30',
  backup: 'weekly',
};

const HIDDEN = new Set<string>(['underline', 'eraser']);

export const BUTTONS: ButtonPreferences = {
  tools: MARKING_TOOLS.map((tool) => ({ ...tool, shown: !HIDDEN.has(tool.id) })),
  topRight: READER_ACTIONS.flat()
    .filter((action) => action.id !== 'more')
    .map((action) => ({ ...action, shown: true })),
  toolsGo: 'bottom',
};

export const SHORTCUTS: readonly (readonly ShortcutGroup[])[] = [
  [
    {
      title: 'Moving around',
      shortcuts: [
        { action: 'Search every PDF', keys: ['⌘', 'K'] },
        { action: 'Find in this PDF', keys: ['⌘', 'F'] },
        { action: 'Next page', keys: ['→'] },
        { action: 'Previous page', keys: ['←'] },
        { action: 'Go to page', keys: ['⌘', 'G'] },
      ],
    },
    {
      title: 'Opening',
      shortcuts: [
        { action: 'Contents', keys: ['C'] },
        { action: 'Highlights and notes', keys: ['H'] },
        { action: 'Focus', keys: ['F'] },
      ],
    },
  ],
  [
    {
      title: 'Highlight in',
      shortcuts: DEFAULT_COLOUR_NAMES.map(({ name }, index) => ({
        action: name,
        keys: [String(index + 1)],
      })),
    },
    {
      title: 'Marking',
      shortcuts: [
        { action: 'Underline', keys: ['U'] },
        { action: 'Add note', keys: ['N'] },
        { action: 'Undo', keys: ['⌘', 'Z'] },
        { action: 'Redo', keys: ['⌘', '⇧', 'Z'] },
      ],
    },
  ],
];
