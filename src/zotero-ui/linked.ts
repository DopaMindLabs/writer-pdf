import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';

export const isPdf = (item: Item) =>
  item.itemType === 'attachment' && item.contentType === 'application/pdf';

const linkedKeys = ({ papers, scope, client }: Props) =>
  papers.flatMap(({ state, scope: own, source }) =>
    state === 'active' &&
    own === scope &&
    source.kind === 'zotero' &&
    source.account === client.account
      ? [source]
      : [],
  );

/** This file, or this reference without a file, is already in the library here. */
export const isLinked = (item: Item, props: Props) =>
  linkedKeys(props).some((source) => source.attachmentKey === item.key);

/** The paper is in the library here, through any of its files. */
export const inLibrary = (item: Item, props: Props) =>
  linkedKeys(props).some(
    (source) => source.itemKey === item.key || source.attachmentKey === item.key,
  );
