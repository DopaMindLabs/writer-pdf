import type { Props } from './review.types';
import { useReview } from './useReview';
import { BatchReview } from './BatchReview';
import { SingleReview } from './SingleReview';

export const AddReview = (props: Props) => {
  const review = useReview(props);
  const { drafts } = props.state;
  return (
    <dialog
      aria-label="Review selected PDFs"
      ref={(el) => {
        el?.showModal();
      }}
      onCancel={review.close}
      className="m-auto max-h-[90dvh] bg-paper text-ink backdrop:bg-black/25"
    >
      <fieldset disabled={review.busy} className="min-w-0">
        {drafts.length > 1 ? (
          <BatchReview review={review} state={props.state} />
        ) : (
          <SingleReview draft={drafts[0]} review={review} />
        )}
        {review.error && <p role="alert">{review.error}</p>}
      </fieldset>
    </dialog>
  );
};
