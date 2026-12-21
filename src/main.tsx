import { createRoot } from 'react-dom/client';
import { App } from './App';
import { configurePdfWorker } from '@dopamindlabs/writer-pdf/worker';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?raw';
import './style.css';

configurePdfWorker(URL.createObjectURL(new Blob([worker], { type: 'text/javascript' })));
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(<App />);
