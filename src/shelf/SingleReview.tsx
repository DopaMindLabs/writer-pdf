import type { Prepared } from '@/library';
import type { Review } from './review.types';
import { useDraft } from './useDraft';
import { draftPicture } from './draftPicture';
import { Button } from '@/ui/Button';
import { ReviewField } from './ReviewField';
import { ReviewStatus } from './ReviewStatus';

export const SingleReview = ({ draft, review: r }: { readonly draft: Prepared; readonly review: Review }) => {
  const { title, name, authors, by, date, year, tags, tag, save } = useDraft(draft, r);
  return (
    <section className="w-120 max-w-full border border-rule bg-paper p-6 text-field wrap-anywhere shadow-popover">
      <h2 className="title-window">Add a PDF</h2>
      <div className="float-right ml-4 w-24">{draftPicture(draft)}</div>
      {r.duplicate(draft) ? (
        <>
          <p className="my-2.5">Already in your library. Keep the existing highlights and notes.</p>
          <Button
            onClick={() => {
              r.submit(draft, true);
            }}
          >
            Open existing
          </Button>
        </>
      ) : (
        <>
          <ReviewField label="Title" value={title} change={name} />
          <ReviewField label="Authors (separate with semicolons)" value={authors} change={by} />
          <ReviewField label="Year" value={date} change={year} />
          <ReviewField label="Tags" value={tags} change={tag} />
          <ReviewField label="Collection" value={r.collection} change={r.move} />
          <ReviewStatus review={r} />
          <div className="my-4 flex flex-wrap gap-2">
            <Button
              disabled={!title}
              onClick={() => {
                save(false);
              }}
            >
              Add and close
            </Button>
            <Button
              kind="primary"
              disabled={!title}
              onClick={() => {
                save(true);
              }}
            >
              Add and read
            </Button>
          </div>
        </>
      )}
      <Button onClick={r.close}>Cancel</Button>
    </section>
  );
};
