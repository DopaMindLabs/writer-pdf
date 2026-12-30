import { noteHtml } from './noteHtml.js';

export const NoteText = ({ note = '' }: { readonly note?: string }) => (
  <div
    className="text-field leading-6 break-words text-ink [&_:is(p,ul,ol,blockquote)+*]:mt-3 [&_blockquote]:border-l [&_blockquote]:border-rule [&_blockquote]:pl-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
    dangerouslySetInnerHTML={{ __html: noteHtml(note) }}
  />
);
