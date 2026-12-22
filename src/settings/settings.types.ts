import type { NamedColour } from '@/ui/highlightColour';
import type { Shelf } from '@/shelf/shelves';

export type PageColour = 'white' | 'cream' | 'grey' | 'dark';
export type PageMovement = 'scroll' | 'one' | 'two';

export interface ReadingPreferences {
  pageColour: PageColour;
  movement: PageMovement;
  zoom: 'width' | 'page' | 'actual';
  trimMargins: boolean;
  showHighlights: boolean;
  startAt: 'last' | 'first';
  showContents: boolean;
  font: 'serif' | 'sans';
  textSize: number;
  lineSpacing: 'normal' | 'wide' | 'wider';
}

export interface HighlightPreferences {
  colours: readonly NamedColour[];
  highlightAtOnce: boolean;
  marksAtEdge: boolean;
  penMarks: 'show' | 'hide';
}

export type FocusTool = 'highlight' | 'note' | 'undo' | 'find' | 'pen' | 'box';

export interface FocusPreferences {
  read: 'section' | 'pages' | 'end';
  minutes: '15' | '25' | '45' | 'none';
  askQuestion: boolean;
  fade: boolean;
  mute: boolean;
  showTime: boolean;
  tools: readonly FocusTool[];
  askFound: boolean;
  remindBreak: boolean;
  sound: boolean;
}

export interface CitationPreferences {
  style: 'harvard' | 'apa' | 'mla' | 'vancouver';
  quotationMarks: boolean;
  addCitation: boolean;
  addPage: boolean;
  saveAs: 'bibtex' | 'ris';
  fillDetails: boolean;
}

export type ThemeName = 'light' | 'dark' | 'hc-light' | 'hc-dark';

export interface AppearancePreferences {
  theme: ThemeName;
  matchDevice: boolean;
  controlSize: 'small' | 'normal' | 'large';
  lessMovement: boolean;
  underlineLinks: boolean;
  bolderOutline: boolean;
  language: 'en-GB';
}

export type PenAction = 'highlight' | 'eraser' | 'undo' | 'redo' | 'choose' | 'turn' | 'nothing';

export interface PenPreferences {
  penOnly: boolean;
  penButton: PenAction;
  penDoubleTap: PenAction;
  touchHold: PenAction;
  twoFingerTap: PenAction;
  threeFingerTap: PenAction;
  edgeTap: PenAction;
  hand: 'left' | 'right';
}

export interface LibraryPreferences {
  shelf: Shelf;
  then: 'stay' | 'open';
  keepRemoved: '7' | '30' | '90';
  backup: 'daily' | 'weekly' | 'off';
}

export interface SectionProps<Preferences> {
  value: Preferences;
  onChange: (next: Preferences) => void;
}
