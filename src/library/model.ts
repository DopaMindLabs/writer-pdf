import { z } from 'zod';

export const keySchema = z.string().regex(/^[A-Z0-9]{8}$/);
export const accountSchema = z.string().regex(/^(?:[1-9]\d{0,19}|local-[a-zA-Z0-9_-]{1,128})$/);
const label = z.string().max(4096);
const idSchema = z.string().min(1).max(256);
const timestamp = z.int().nonnegative();
export const zoteroSource = z.strictObject({
  kind: z.literal('zotero'),
  account: accountSchema,
  referenceOnly: z.literal(true).optional(),
  attachmentKey: keySchema,
  itemKey: keySchema.optional(),
  fingerprint: label.optional(),
});
export const sourceSchema = z.discriminatedUnion('kind', [
  zoteroSource,
  z.strictObject({ kind: z.literal('local'), fileId: idSchema }),
]);
const creator = z.object({
  creatorType: label,
  firstName: label.optional(),
  lastName: label.optional(),
  name: label.optional(),
});
export const tagSchema = z.object({ tag: label, type: z.int().optional() });
const editableFields = {
  title: label,
  date: label,
  creators: z.array(creator),
  tags: z.array(tagSchema),
  collections: z.array(keySchema),
  DOI: label,
  ISBN: label,
  url: label,
  publicationTitle: label,
  pages: label,
  volume: label,
  issue: label,
  publisher: label,
  place: label,
  edition: label,
  abstractNote: z.string().max(500000),
  extra: z.string().max(500000),
  language: label,
  note: z.string().max(2000000),
  annotationComment: z.string().max(500000),
  annotationText: z.string().max(500000),
  annotationColor: label,
  annotationSortIndex: label,
  annotationPosition: z.string().max(65000),
  annotationPageLabel: label,
};
export const editSchema = z.strictObject(editableFields).partial();
export const recordSchema = z.object({
  ...editSchema.shape,
  key: keySchema,
  version: timestamp,
  itemType: idSchema,
  deleted: z.union([z.literal(1), z.literal(0), z.boolean()]).optional(),
  parentItem: keySchema.or(z.literal(false)).optional(),
  linkMode: label.optional(),
  filename: label.optional(),
  contentType: label.optional(),
  md5: label.nullish(),
  annotationType: label.optional(),
  annotationIsExternal: z.boolean().optional(),
  dateAdded: label.optional(),
  dateModified: label.optional(),
});
export const boxSchema = z
  .strictObject({
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
    w: z.number().positive().max(1),
    h: z.number().positive().max(1),
  })
  .refine((r) => r.x + r.w <= 1.00001 && r.y + r.h <= 1.00001);
export const markSchema = z.strictObject({
  id: idSchema,
  remoteKey: keySchema.optional(),
  kind: z.enum(['highlight', 'underline', 'strikethrough', 'image', 'note', 'ink', 'text']),
  page: z.int().positive(),
  rects: z.array(boxSchema).max(8000),
  quote: z.string().max(500000),
  color: label,
  note: z.string().max(500000).optional(),
  tags: z.array(label).optional(),
  createdAt: timestamp,
  paths: z.array(z.array(z.number())).optional(),
  width: z.number().positive().optional(),
  group: idSchema.optional(),
});
export const paperSchema = z.strictObject({
  id: idSchema,
  scope: idSchema,
  title: label,
  source: sourceSchema,
  createdAt: timestamp,
  state: z.enum(['active', 'missing', 'removed', 'archived']),
  removedAt: timestamp.optional(),
  missingBeforeRemoval: z.boolean().optional(),
  records: z.array(recordSchema),
  preserved: z.array(recordSchema).optional(),
  trash: z.array(z.strictObject({ record: recordSchema, removedAt: timestamp })),
  marks: z.array(markSchema),
});
export type ZoteroSource = z.infer<typeof zoteroSource>;
export type PdfSource = z.infer<typeof sourceSchema>;
export type Item = z.infer<typeof recordSchema>;
export type Fields = z.infer<typeof editSchema>;
export type Paper = z.infer<typeof paperSchema>;
export type Mark = z.infer<typeof markSchema>;
export type Box = z.infer<typeof boxSchema>;
export interface LibraryChange {
  items: Item[];
  deleted: string[];
}
