import { CoverStack } from './CoverStack';

const Article = () => (
  <svg viewBox="0 0 120 164" className="bg-page-white stroke-cover-line" fill="none">
    <path d="M12 16h74m-74 7h42" strokeWidth="3" />
    {Array.from({ length: 19 }, (_, i) => (
      <path key={i} d={`M12 ${String(35 + i * 6)}h45m6 0h45`} />
    ))}
  </svg>
);
const Book = () => (
  <svg viewBox="0 0 120 164" className="bg-cover-navy stroke-page-white" fill="none">
    <path d="M8 0v164M22 30h76M22 36h76M22 140h28" />
    <path d="M83 0v24l7-6 7 6V0" className="fill-page-white" />
  </svg>
);
const DropCover = () => (
  <svg viewBox="0 0 120 164" className="bg-page-white text-page-ink" fill="currentColor">
    <text x="60" y="46" textAnchor="middle" className="font-serif text-sm">
      Drop a PDF here
    </text>
    <path d="M60 66v34m-12-12 12 12 12-12M37 104v6h46v-6" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M15 133h90m-90 6h90m-90 6h58" className="stroke-cover-line" />
  </svg>
);
export const EmptyLibraryCovers = () => <CoverStack left={<Article />} right={<Book />} front={<DropCover />} />;
