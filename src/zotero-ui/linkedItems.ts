import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';

export const isPdf = (item: Item) =>
  item.itemType === 'attachment' && item.contentType === 'application/pdf';

const linkedSources = ({ papers, scope, client }: Props) =>
  papers.flatMap(({ state, scope: own, source }) =>
    state === 'active' &&
    own === scope &&
    source.kind === 'zotero' &&
    source.account === client.account
      ? [source]
      : [],
  );

/** A reference without a file is linked under its own key. */
export const isLinked = (item: Item, props: Props) =>
  linkedSources(props).some((source) => source.attachmentKey === item.key);

export const isInLibrary = (item: Item, props: Props) =>
  linkedSources(props).some(
    (source) => source.itemKey === item.key || source.attachmentKey === item.key,
  );
