import { z } from 'zod';
import { HIGHLIGHT_COLOURS } from '@/ui/highlightColour';
import { BUTTONS } from './defaults';
import type { ButtonChoice } from './ButtonList';

const penAction = z.enum(['highlight', 'eraser', 'undo', 'redo', 'choose', 'turn', 'nothing']);
const shortcuts = z.object({
  title: z.string(),
  shortcuts: z.array(z.object({ action: z.string(), keys: z.array(z.string()) })),
});
const colour = z.object({ id: z.string().min(1), colour: z.enum(HIGHLIGHT_COLOURS), name: z.string() });
const buttonList = (original: readonly ButtonChoice[]) =>
  z
    .array(z.object({ id: z.string(), shown: z.boolean() }))
    .length(original.length)
    .refine((entries) => new Set(entries.map((b) => b.id)).size === entries.length)
    .transform((entries, ctx) =>
      entries.map(({ id, shown }) => {
        const button = original.find((b) => b.id === id);
        if (button) return { ...button, shown };
        ctx.addIssue({ code: 'custom', message: 'Unknown button' });
        return z.NEVER;
      }),
    );

export const preferenceSchema = z.object({
  appearance: z.object({
    theme: z.enum(['light', 'dark', 'hc-light', 'hc-dark']),
    matchDevice: z.boolean(),
    controlSize: z.enum(['small', 'normal', 'large']),
    lessMovement: z.boolean(),
    underlineLinks: z.boolean(),
    bolderOutline: z.boolean(),
    language: z.literal('en-GB'),
  }),
  buttons: z.object({
    tools: buttonList(BUTTONS.tools),
    topRight: buttonList(BUTTONS.topRight),
    toolsGo: z.enum(['left', 'bottom', 'right']),
  }),
  citations: z.object({
    style: z.enum(['harvard', 'apa', 'mla', 'vancouver']),
    quotationMarks: z.boolean(),
    addCitation: z.boolean(),
    addPage: z.boolean(),
    saveAs: z.enum(['bibtex', 'ris']),
    fillDetails: z.boolean(),
  }),
  focus: z.object({
    read: z.enum(['section', 'pages', 'end']),
    minutes: z.enum(['15', '25', '45', 'none']),
    askQuestion: z.boolean(),
    fade: z.boolean(),
    mute: z.boolean(),
    showTime: z.boolean(),
    tools: z.array(z.enum(['highlight', 'note', 'undo', 'find', 'pen', 'box'])),
    askFound: z.boolean(),
    remindBreak: z.boolean(),
    sound: z.boolean(),
  }),
  highlights: z.object({
    colours: z
      .array(colour)
      .min(1)
      .max(HIGHLIGHT_COLOURS.length)
      .refine((entries) => new Set(entries.map((c) => c.colour)).size === entries.length)
      .refine((entries) => new Set(entries.map((c) => c.id)).size === entries.length),
    highlightAtOnce: z.boolean(),
    marksAtEdge: z.boolean(),
    penMarks: z.enum(['show', 'hide']),
  }),
  library: z.object({
    shelf: z.enum(['reading', 'finished', 'toRead']),
    then: z.enum(['stay', 'open']),
    keepRemoved: z.enum(['7', '30', '90']),
    backup: z.enum(['daily', 'weekly', 'off']),
  }),
  pen: z.object({
    penOnly: z.boolean(),
    penButton: penAction,
    penDoubleTap: penAction,
    touchHold: penAction,
    twoFingerTap: penAction,
    threeFingerTap: penAction,
    edgeTap: penAction,
    hand: z.enum(['left', 'right']),
  }),
  reading: z.object({
    pageColour: z.enum(['white', 'cream', 'grey', 'dark']),
    movement: z.enum(['scroll', 'one', 'two']),
    zoom: z.enum(['width', 'page', 'actual']),
    trimMargins: z.boolean(),
    showHighlights: z.boolean(),
    startAt: z.enum(['last', 'first']),
    showContents: z.boolean(),
    font: z.enum(['serif', 'sans']),
    textSize: z.int().min(12).max(24),
    lineSpacing: z.enum(['normal', 'wide', 'wider']),
  }),
  shortcuts: z.array(z.array(shortcuts)),
});
