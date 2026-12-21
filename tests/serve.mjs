import { preview } from 'vite';
import config from '../desktop/tauri.conf.json' with { type: 'json' };
await preview({
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
    headers: { 'Content-Security-Policy': config.app.security.csp },
  },
});
