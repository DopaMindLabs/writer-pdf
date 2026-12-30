import { StatusGlyph } from '@dopamindlabs/writer-ui/StatusGlyph';

export const ErrorMessage = ({ message }: { readonly message?: string }) =>
  message ? (
    <p role="alert" className="py-2">
      <StatusGlyph kind="warning" className="font-medium">
        {message}
      </StatusGlyph>
    </p>
  ) : null;
