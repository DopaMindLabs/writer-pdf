import { z } from 'zod';
import { pdfjs } from '@dopamindlabs/writer-pdf/adapter';
import { ensurePdfWorker } from '@dopamindlabs/writer-pdf/worker';
import { sniffPdfMagic } from '@dopamindlabs/writer-pdf/bytes';
import type { PageFrame } from '@dopamindlabs/writer-pdf/zotero';
import { indexPages } from './index.js';

type Doc = Awaited<ReturnType<typeof pdfjs.getDocument>['promise']>;
const picture = async (page: Awaited<ReturnType<Doc['getPage']>>) => {
  const canvas = document.createElement('canvas');
  const viewport = page.getViewport({ scale: 360 / page.getViewport({ scale: 1 }).width });
  canvas.width = 360;
  canvas.height = Math.min(700, Math.ceil(viewport.height));
  await page.render({ canvas, viewport }).promise;
  return canvas.toDataURL('image/jpeg', 0.78);
};
const pageOf = async (doc: Doc, dest: unknown) => {
  const value: unknown = typeof dest === 'string' ? await doc.getDestination(dest) : dest;
  if (!Array.isArray(value)) return 1;
  const ref: unknown = value[0];
  if (typeof ref === 'number') return ref + 1;
  if (
    ref &&
    typeof ref === 'object' &&
    'num' in ref &&
    'gen' in ref &&
    typeof ref.num === 'number' &&
    typeof ref.gen === 'number'
  )
    return 1 + (await doc.getPageIndex({ num: ref.num, gen: ref.gen }));
  return 1;
};
const outlineEntry = z.object({ title: z.string(), dest: z.unknown() });
const contents = async (doc: Doc) => {
  const outline = await doc.getOutline();
  const items = [];
  for (const entry of outline.slice(0, 1000)) {
    items.push({ title: entry.title, page: await pageOf(doc, entry.dest), level: 0 as const });
    for (const child of entry.items.slice(0, 50)) {
      const nested = outlineEntry.parse(child);
      items.push({ title: nested.title, page: await pageOf(doc, nested.dest), level: 1 as const });
    }
  }
  return items;
};
const inspect = async (doc: Doc) => {
  const frames: PageFrame[] = [];
  const pages: string[] = [];
  const labels = await doc.getPageLabels();
  let cover = '';
  if (doc.numPages < 1) throw new Error('Empty PDF');
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    frames.push({ view: page.view, rotation: page.rotate, label: labels?.[n - 1] });
    // Damaged thumbnails or text layers must not prevent reading the remaining pages.
    if (n === 1) cover = await picture(page).catch(() => '');
    const text = await page.getTextContent().catch(() => ({ items: [] }));
    pages.push(text.items.map((item) => ('str' in item ? item.str : '')).join(' '));
    page.cleanup();
  }
  // The outline is optional and its destinations can refer to pages absent from the file.
  return { frames, cover, index: indexPages(pages), outline: await contents(doc).catch(() => []) };
};
export const inspectPdf = async (blob: Blob, password?: string) => {
  if (blob.size > 100 * 1024 * 1024 || !(await sniffPdfMagic(blob))) throw new Error('Choose a PDF up to 100 MB.');
  ensurePdfWorker();
  const task = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), password });
  try {
    return await inspect(await task.promise);
  } finally {
    await task.destroy();
  }
};
export type Inspection = Awaited<ReturnType<typeof inspectPdf>>;
