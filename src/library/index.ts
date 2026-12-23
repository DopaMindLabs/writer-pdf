import { paperSchema, zoteroSource, type Paper, type ZoteroSource, type Item, type LibraryChange } from './model.js';
export {
  keySchema,
  accountSchema,
  paperSchema,
  sourceSchema,
  zoteroSource,
  editSchema,
  recordSchema,
  markSchema,
  boxSchema,
} from './model.js';
export type { PdfSource, Paper, Mark, Item, Fields, Box, ZoteroSource, LibraryChange } from './model.js';

export const createPaper = (input: Pick<Paper, 'title' | 'scope' | 'source'>): Paper =>
  paperSchema.parse({
    ...input,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    state: 'active',
    records: [],
    marks: [],
    trash: [],
  });

export const removePaper = (paper: Paper, now = Date.now()): Paper =>
  paper.state === 'removed' || paper.state === 'archived'
    ? paper
    : { ...paper, state: 'removed', removedAt: now, missingBeforeRemoval: paper.state === 'missing' };

export const restorePaper = (paper: Paper): Paper => {
  if (paper.state !== 'removed' && paper.state !== 'archived') return paper;
  const restored: Paper = { ...paper, state: paper.missingBeforeRemoval ? 'missing' : 'active' };
  delete restored.removedAt;
  delete restored.missingBeforeRemoval;
  return restored;
};

export const expireRemoval = (paper: Paper, now: number, days: 7 | 30 | 90 = 30): Paper | null => {
  if (paper.state !== 'removed' || paper.removedAt === undefined || now - paper.removedAt < days * 86400000) return paper;
  return paper.source.kind === 'local' ? null : { ...paper, state: 'archived' };
};

export const keepLocal = (paper: Paper, fileId: string): Paper =>
  paperSchema.parse({ ...restorePaper(paper), state: 'active', source: { kind: 'local', fileId } });

export const linkPaper = (paper: Paper, input: ZoteroSource): Paper => {
  const source = zoteroSource.parse(input);
  const old = paper.source;
  if (old.kind === 'zotero') {
    if (old.account !== source.account) throw new Error('Zotero account changed');
    if (
      (old.fingerprint && old.fingerprint !== source.fingerprint) ||
      (old.attachmentKey !== source.attachmentKey && !old.fingerprint)
    )
      throw new Error('Different PDF');
  }
  return { ...restorePaper(paper), state: 'active', source };
};

export const libraryView = (papers: readonly Paper[]) => ({
  active: papers.filter((p) => p.state === 'active' || p.state === 'missing'),
  removed: papers.filter((p) => p.state === 'removed'),
  archived: papers.filter((p) => p.state === 'archived'),
});

export const belongsTo = (source: ZoteroSource, item: Item) => {
  if (!source.referenceOnly && item.key === source.attachmentKey) return item.itemType === 'attachment';
  if (item.key === source.itemKey) return !['attachment', 'annotation', 'note'].includes(item.itemType);
  if (item.itemType === 'annotation') return !source.referenceOnly && item.parentItem === source.attachmentKey;
  return (
    item.itemType === 'note' &&
    !!item.parentItem &&
    (item.parentItem === source.itemKey || item.parentItem === source.attachmentKey)
  );
};

const changedFile = (source: ZoteroSource, attachment?: Item) =>
  !!source.fingerprint && !!attachment?.md5 && source.fingerprint !== attachment.md5;

const freshItems = (records: Map<string, Item>, source: ZoteroSource, change: LibraryChange) => {
  const deleted = new Set(change.deleted);
  const updates = change.items.filter(
    (item) => belongsTo(source, item) && item.version >= (records.get(item.key)?.version ?? 0),
  );
  for (const item of updates) if (item.deleted) deleted.add(item.key);
  const attachment = updates.find((item) => item.key === source.attachmentKey);
  const missing =
    deleted.has(source.attachmentKey) ||
    !!(source.itemKey && deleted.has(source.itemKey)) ||
    changedFile(source, attachment);
  return { deleted, updates, attachment, missing };
};
const stillMissing = (paper: Paper, attachment?: Item) => paper.state === 'missing' && !attachment;
const inactive = (p: Paper) => p.state === 'removed' || p.state === 'archived';
const paperTitle = (ref: Item | undefined, title: string) => (ref?.title?.trim() ? ref.title.trim() : title);
const preservedRecords = (paper: Paper, deleted: Set<string>, records: Map<string, Item>) => {
  const saved = new Map(paper.preserved?.map((item) => [item.key, item]));
  if (paper.state === 'missing')
    for (const record of paper.records) if (deleted.has(record.key)) saved.set(record.key, record);
  for (const item of records.values()) saved.delete(item.key);
  return [...saved.values()];
};
/** Zotero can report an attachment and all its children in a single unordered deletion batch. */
export const reconcile = (paper: Paper, change: LibraryChange, now = Date.now()): Paper => {
  const source = paper.source;
  if (source.kind !== 'zotero' || inactive(paper)) return paper;
  const records = new Map(paper.records.map((r) => [r.key, r]));
  const { deleted, updates, attachment, missing } = freshItems(records, source, change);
  if (missing || stillMissing(paper, attachment)) return { ...paper, state: 'missing' };
  const trash = paper.trash.filter((entry) => now - entry.removedAt < 30 * 86400000);
  for (const item of updates) if (!item.deleted) records.set(item.key, item);
  for (const key of deleted) {
    const record = records.get(key);
    if (record && paper.state !== 'missing') trash.push({ record, removedAt: now });
    records.delete(key);
  }
  const ref = records.get(source.itemKey ?? source.attachmentKey);
  return {
    ...paper,
    preserved: preservedRecords(paper, deleted, records),
    state: 'active',
    title: paperTitle(ref, paper.title),
    records: [...records.values()],
    trash,
  };
};
