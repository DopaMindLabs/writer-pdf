import DOMPurify from 'dompurify';

export const noteHtml = (text: string) =>
  DOMPurify.sanitize(text, {
    ALLOWED_TAGS: [
      'p',
      'span',
      'br',
      'strong',
      'em',
      'b',
      'i',
      'sup',
      'sub',
      'ol',
      'ul',
      'li',
      'blockquote',
      'h1',
      'h2',
      'h3',
      'pre',
      'code',
    ],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  });

/** The words of a note, without its layout. */
export const plain = (text: string) =>
  new DOMParser().parseFromString(noteHtml(text), 'text/html').body.textContent.trim();
