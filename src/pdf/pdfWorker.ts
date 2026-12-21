import { pdfjs } from './pdfAdapter.js';
import bundledWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

export const PINNED_PDFJS_VERSION = '6.5.438';
let workerUrl = bundledWorker;

/** The desktop host can supply an offline worker before opening a document. */
export const configurePdfWorker = (url: string): void => {
  workerUrl = url;
  ensurePdfWorker();
};

export const ensurePdfWorker = (): void => {
  if (pdfjs.GlobalWorkerOptions.workerSrc !== workerUrl) {
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  }
};
