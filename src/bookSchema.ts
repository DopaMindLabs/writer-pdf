import { invariant } from '@/lib/invariant';
import { z } from 'zod';
import { paperSchema } from '@dopamindlabs/writer-pdf/library';
import type { Book } from './book.types';

const frame = z.object({
  view: z
    .array(z.number())
    .length(4)
    .refine(([left, bottom, right, top]) => left < right && bottom < top),
  rotation: z.int().multipleOf(90),
  label: z.string().optional(),
});
const page = z.int().positive();
const scan = z
  .object({
    frames: z.array(frame).min(1),
    cover: z.union([z.literal(''), z.string().startsWith('data:image/jpeg;base64,')]),
    index: z.array(z.object({ page, text: z.string(), folded: z.string() })),
    outline: z.array(z.object({ title: z.string(), page, level: z.union([z.literal(0), z.literal(1)]) })),
  })
  .refine(({ frames, index }) => frames.length === index.length && index.every((v, i) => v.page === i + 1));

// Backups omit the derived scan so a restored book is indexed from its PDF.
export const backupBook = z.object({
  paper: paperSchema,
  page: z.int().nonnegative(),
  last: z.int(),
  shelf: z.enum(['reading', 'finished', 'toRead']),
  tags: z.array(z.string()),
  collection: z.string(),
  bookmarks: z.array(page),
  hash: z.string().optional(),
  privateNote: z.string(),
});
const storedBook = backupBook.extend({ scan: scan.optional() });

export const parseBook = (id: string, value: unknown): Book => {
  const book = storedBook.parse(value);
  invariant(book.paper.id === id && book.paper.scope === 'personal', () => 'Invalid library record');
  invariant(!book.scan || book.page <= book.scan.frames.length, () => 'Invalid reading position');
  return book;
};
