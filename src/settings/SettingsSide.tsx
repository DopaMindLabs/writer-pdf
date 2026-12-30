import { ChevronLeftIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';
import { SearchField } from '@/ui/SearchField';
import { SideNavItem } from '@/ui/SideNavItem';
import { SETTINGS_SECTIONS, type SettingsSection } from './settingsSections';

export interface SettingsSideProps {
  current: SettingsSection;
  query: string;
  version: string;
  onSelect: (section: SettingsSection) => void;
  onSearch: (query: string) => void;
  onBack: () => void;
}

const matches = (name: string, query: string) =>
  name.toLowerCase().includes(query.trim().toLowerCase());

export const SettingsSide = (props: SettingsSideProps) => (
  <nav
    aria-label="Settings"
    className="flex w-56 shrink-0 flex-col border-r border-rule bg-paper-2"
  >
    <div className="flex items-center gap-1 pt-4.5 pr-5 pb-4 pl-3">
      <IconButton label="Back to library" icon={ChevronLeftIcon} onClick={props.onBack} />
      <p className="title-page text-ink">Settings</p>
    </div>
    <div className="px-5 pb-4">
      <SearchField label="Search settings" value={props.query} onChange={props.onSearch} />
    </div>
    {SETTINGS_SECTIONS.map((group) => (
      <div key={group.map((entry) => entry.id).join()} className="pb-4">
        {group
          .filter((entry) => matches(entry.name, props.query))
          .map((entry) => (
            <SideNavItem
              key={entry.id}
              icon={entry.icon}
              label={entry.name}
              current={entry.id === props.current}
              onSelect={() => {
                props.onSelect(entry.id);
              }}
            />
          ))}
      </div>
    ))}
    <span className="flex-1" />
    <p className="px-5 py-4 text-caption text-ink-3">{`Version ${props.version}`}</p>
  </nav>
);
