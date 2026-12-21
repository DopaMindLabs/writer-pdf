// Both hosts need the text layer styles for correctly positioned selections.
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import './selection.css';

export { Document, Page, pdfjs } from 'react-pdf';
export type { DocumentProps, PageProps } from 'react-pdf';
