import { createRoot } from 'react-dom/client';
import pageIcon from '@dopamindlabs/writer-ui/icons/web/page-icon.svg?no-inline';
import { App } from './App';
import { configurePdfWorker } from '@dopamindlabs/writer-pdf/worker';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?raw';
import './style.css';
import './ui/tokens.scss';

configurePdfWorker(URL.createObjectURL(new Blob([worker], { type: 'text/javascript' })));
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(
  <>
    <link rel="icon" type="image/svg+xml" href={pageIcon} />
    <App />
  </>,
);
