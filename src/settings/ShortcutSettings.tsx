import { ShortcutKeys } from '@/ui/ShortcutKeys';
import { SettingGroup } from './SettingGroup';
import { SettingRow } from './SettingRow';

export interface Shortcut {
  action: string;
  keys: readonly string[];
}

export interface ShortcutGroup {
  title: string;
  shortcuts: readonly Shortcut[];
}

export interface ShortcutSettingsProps {
  /** Two columns, each a list of groups. */
  columns: readonly (readonly ShortcutGroup[])[];
  onEdit: (action: string) => void;
}

export const ShortcutSettings = ({ columns, onEdit }: ShortcutSettingsProps) => (
  <div className="grid grid-cols-1 gap-x-18 gap-y-8 lg:grid-cols-2">
    {columns.map((groups) => (
      <div key={groups.map((group) => group.title).join()}>
        {groups.map((group) => (
          <SettingGroup key={group.title} title={group.title}>
            {group.shortcuts.map(({ action, keys }) => (
              <SettingRow key={action} label={action}>
                <ShortcutKeys
                  action={action}
                  keys={keys}
                  onEdit={() => {
                    onEdit(action);
                  }}
                />
              </SettingRow>
            ))}
          </SettingGroup>
        ))}
      </div>
    ))}
  </div>
);
