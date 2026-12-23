import { useSyncExternalStore } from 'react';
import type { ResearchController } from '@dopamindlabs/writer-pdf/zotero';

export const useConnection = (controller: ResearchController) =>
  useSyncExternalStore(controller.subscribe, controller.status, controller.status);
