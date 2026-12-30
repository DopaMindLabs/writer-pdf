import { LabelledField } from '@/ui/LabelledField';
import { NativeSelect } from '@dopamindlabs/writer-ui/NativeSelect';
import type { Review } from './review.types';
import { SHELVES } from './shelves';

export const ReviewStatus = ({ review: r }: { readonly review: Review }) => (
  <LabelledField label="Status">
    <NativeSelect
      options={SHELVES}
      value={r.shelf}
      onChange={(e) => {
        const s = SHELVES.find((s) => s.value === e.target.value);
        if (s) r.place(s.value);
      }}
    />
  </LabelledField>
);
