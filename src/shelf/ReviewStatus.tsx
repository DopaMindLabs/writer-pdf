import type { Review } from './review.types';
import { SHELVES } from './shelves';

export const ReviewStatus = ({ review: r }: { readonly review: Review }) => (
  <label>
    Status
    <select
      value={r.shelf}
      onChange={(e) => {
        const s = SHELVES.find((s) => s.value === e.target.value);
        if (s) r.place(s.value);
      }}
    >
      {SHELVES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  </label>
);
