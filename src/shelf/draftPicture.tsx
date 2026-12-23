import type { Prepared } from '@/library';

export const picture = (d: Prepared) => <img src={d.opened.scan.cover} className="w-full" alt="" />;
