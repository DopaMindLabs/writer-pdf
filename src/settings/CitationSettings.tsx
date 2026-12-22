import { ChipGroup } from '@/ui/ChipGroup';
import type { Choice } from '@/ui/ui.types';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { CitationPreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';

const STYLES: readonly Choice<CitationPreferences['style']>[] = [
  { value: 'harvard', label: 'Harvard' },
  { value: 'apa', label: 'APA' },
  { value: 'mla', label: 'MLA' },
  { value: 'vancouver', label: 'Vancouver' },
];
const FORMATS: readonly Choice<CitationPreferences['saveAs']>[] = [
  { value: 'bibtex', label: 'BibTeX' },
  { value: 'ris', label: 'RIS' },
];

export const CitationSettings = ({ value, onChange }: SectionProps<CitationPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Style">
        <div className="border-b border-rule-s pt-1 pb-4.5">
          <ChipGroup label="Style" choices={STYLES} value={value.style} onChange={set('style')} />
        </div>
      </SettingGroup>
      <SettingGroup title="When I copy text">
        <SwitchRow
          label="Add quotation marks"
          checked={value.quotationMarks}
          onChange={set('quotationMarks')}
        />
        <SwitchRow
          label="Add the citation"
          checked={value.addCitation}
          onChange={set('addCitation')}
        />
        <SwitchRow label="Add the page number" checked={value.addPage} onChange={set('addPage')} />
      </SettingGroup>
      <SettingGroup title="References">
        <SelectRow
          label="Save references as"
          choices={FORMATS}
          value={value.saveAs}
          onChange={set('saveAs')}
        />
        <SwitchRow
          label="Fill in details when a PDF is added"
          checked={value.fillDetails}
          onChange={set('fillDetails')}
        />
      </SettingGroup>
    </>
  );
};
