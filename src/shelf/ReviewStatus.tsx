import { Label } from '@dopamindlabs/writer-ui/Label';
import { NativeSelect } from '@dopamindlabs/writer-ui/Select';
import type { Review } from './review.types';
import { SHELVES } from './shelves';

export const ReviewStatus = ({ review: r }: { readonly review: Review }) => (
  <Label weight="regular">
    Status
    <NativeSelect
      options={SHELVES}
      value={r.shelf}
      onChange={(e) => {
        const s = SHELVES.find((s) => s.value === e.target.value);
        if (s) r.place(s.value);
      }}
    />
  </Label>
);
