import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
export interface UndoNoticeProps {
  message: string;
  onUndo: () => void;
}

export const UndoNotice = ({ message, onUndo }: UndoNoticeProps) => (
  <div
    role="status"
    className="inline-flex h-11 items-center gap-3 bg-ink pr-1.5 pl-4.5 text-field whitespace-nowrap text-paper"
  >
    {message}
    <ButtonBase
      className="h-11 cursor-pointer px-3 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-paper"
      onClick={onUndo}
    >
      Undo
    </ButtonBase>
  </div>
);
