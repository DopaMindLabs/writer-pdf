import type { Prepared } from '@/library';

export const draftPicture = (d: Prepared) => <img src={d.opened.scan.cover} className="w-full" alt="" />;
