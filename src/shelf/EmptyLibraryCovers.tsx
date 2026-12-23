import { CoverStack } from './CoverStack';
import { ArticleCover } from './ArticleCover';
import { BookCover } from './BookCover';
import { DropCover } from './DropCover';

export const EmptyLibraryCovers = () => (
  <CoverStack left={<ArticleCover />} right={<BookCover />} front={<DropCover />} />
);
