import { Button } from '@/ui/Button';
import { bookReference } from './bookReference';
import { cite, handOffSchema, toBibtex, toRis } from '@dopamindlabs/writer-pdf/citations';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { download } from './backup';
import { marksFor, type Book } from './library';
import type { CitationPreferences } from '@/settings/settings.types';

const textFile = (body: string, name: string) => {
  download(new Blob([body], { type: 'text/plain;charset=utf-8' }), name);
};
const word = async (lines: string[], title: string) => {
  const { Document, Packer, Paragraph } = await import('docx');
  const doc = new Document({ sections: [{ children: lines.map((text) => new Paragraph({ text })) }] });
  download(await Packer.toBlob(doc), title + '.docx');
};
const rgbOf = (value: string) => {
  const n = Number.parseInt(value.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};
const outlined = (mark: Mark) => mark.kind === 'image' || mark.kind === 'note';
const annotated = async (file: Blob, marks: Mark[], title: string) => {
  const { PDFDocument, rgb } = await import('pdf-lib');
  const doc = await PDFDocument.load(await file.arrayBuffer());
  for (const mark of marks) {
    const page = doc.getPage(mark.page - 1);
    const { x, y, width, height } = page.getCropBox();
    if (page.getRotation().angle % 360) throw new Error('Use the notes export for rotated pages.');
    const color = rgb(...rgbOf(mark.color));
    for (const r of mark.rects) {
      if (outlined(mark)) {
        page.drawRectangle({
          x: x + r.x * width,
          y: y + (1 - r.y - r.h) * height,
          width: r.w * width,
          height: r.h * height,
          borderWidth: 2,
          borderColor: color,
        });
        continue;
      }
      const offset = mark.kind === 'strikethrough' ? r.h / 2 : r.h;
      page.drawRectangle({
        x: x + r.x * width,
        y: y + (1 - r.y - offset) * height,
        width: r.w * width,
        height: mark.kind === 'highlight' ? r.h * height : 2,
        color,
        opacity: mark.kind === 'highlight' ? 0.35 : 1,
      });
    }
    for (const path of mark.paths ?? []) {
      const point = (i: number) => ({ x: x + path[i] * width, y: y + (1 - path[i + 1]) * height });
      for (let i = 2; i < path.length; i += 2)
        page.drawLine({ start: point(i - 2), end: point(i), color, thickness: mark.width ?? 2 });
    }
  }
  download(new Blob([Uint8Array.from(await doc.save())], { type: 'application/pdf' }), title + ' annotated.pdf');
};
interface Props {
  book: Book;
  style: CitationPreferences['style'];
  file?: Blob;
}
const useExports = ({ book, file, style }: Props) => {
  const { error, busy, run } = useTask();
  const ref = bookReference(book);
  const title = book.paper.title.replace(/\.pdf$/i, '');
  const cited = cite(ref, style);
  const marks = marksFor(book);
  const excerpts = marks.map((m) => ({ page: m.page, quote: m.quote, comment: m.note ?? '' }));
  const handOff = () =>
    handOffSchema.parse({ format: 'writer-paper-1', title, citation: cited.entry, excerpts, notes: book.privateNote });
  const lines = [
    title,
    cited.entry,
    book.privateNote,
    ...excerpts.map((e) => '“' + e.quote + '” (p. ' + String(e.page) + ') ' + e.comment),
  ];
  const text = (value: string, suffix: string) => () => {
    textFile(value, title + suffix);
  };
  const actions: [string, () => void][] = [
    ['Text', text(lines.join('\n\n'), '.txt')],
    ['Markdown', text('# ' + lines.join('\n\n'), '.md')],
    [
      'Word',
      () => {
        run(() => word(lines, title));
      },
    ],
    [
      'Open in Writer',
      () => {
        textFile(JSON.stringify(handOff()), title + '.writer-paper.json');
      },
    ],
    ['BibTeX', text(toBibtex(ref, book.paper.id), '.bib')],
    ['RIS', text(toRis(ref), '.ris')],
  ];
  if (file)
    actions.push(
      [
        'Original PDF',
        () => {
          download(file, title + '.pdf');
        },
      ],
      [
        'PDF with marks',
        () => {
          run(() => annotated(file, marks, title));
        },
      ],
    );
  return { actions, error, busy, cited };
};
export const Export = (props: Props) => {
  const { actions, error, busy, cited } = useExports(props);
  return (
    <section>
      <h3 className="pt-4 pb-1.5 text-caption text-ink-3">Export</h3>
      <p className="mb-2.5">{cited.entry}</p>
      {!!cited.missing.length && <p className="mb-2.5">Missing {cited.missing.join(', ')}</p>}
      <fieldset disabled={busy} className="flex flex-wrap gap-1.5">
        {actions.map(([label, execute]) => (
          <Button key={label} onClick={execute}>
            {label}
          </Button>
        ))}
      </fieldset>
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
