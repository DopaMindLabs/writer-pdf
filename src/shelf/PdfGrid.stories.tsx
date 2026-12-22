import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SAMPLE_PDFS } from '@/stories/samples/sampleLibrary';
import { PdfTile } from './PdfTile';
import { SelectTile } from './SelectTile';
import { PdfGrid } from './PdfGrid';

const meta = {
  title: 'Library/PDF grid',
  component: PdfGrid,
  args: { children: null },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof PdfGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Covers: Story = {
  render: () => (
    <PdfGrid>
      {SAMPLE_PDFS.map((pdf) => (
        <PdfTile key={pdf.id} pdf={pdf} onOpen={fn()} onMenu={fn()} />
      ))}
    </PdfGrid>
  ),
};

export const SelectSeveral: Story = {
  render: () => (
    <Held<readonly string[]> initial={['handbook', 'method']}>
      {(chosen, onChange) => (
        <PdfGrid>
          {SAMPLE_PDFS.map((pdf) => {
            const selected = chosen.includes(pdf.id);
            return (
              <SelectTile
                key={pdf.id}
                pdf={pdf}
                selected={selected}
                onToggle={() => {
                  onChange(selected ? chosen.filter((id) => id !== pdf.id) : [...chosen, pdf.id]);
                }}
              />
            );
          })}
        </PdfGrid>
      )}
    </Held>
  ),
};
