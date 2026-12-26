import type { IconName } from '@dopamindlabs/writer-ui/icon';
import { MenuItem as WriterMenuItem } from '@dopamindlabs/writer-ui/MenuItem';

export interface MenuItem {
  id: string;
  icon: IconName;
  label: string;
}

export interface MenuListProps {
  label: string;
  /** A line separates one group from the next. */
  groups: readonly (readonly MenuItem[])[];
  onSelect: (id: string) => void;
}

export const MenuList = ({ label, groups, onSelect }: MenuListProps) => (
  <div
    role="group"
    aria-label={label}
    className="w-55 border border-rule bg-paper py-1.5 shadow-popover"
  >
    {groups.map((group, index) => (
      <div
        key={group.map((item) => item.id).join()}
        className={index ? 'mt-1.5 border-t border-rule pt-1.5' : undefined}
      >
        {group.map(({ id, icon, label: text }) => (
          <WriterMenuItem
            key={id}
            label={text}
            icon={icon}
            className="focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink [&_svg]:size-3.5 [&_svg]:stroke-[1.5]"
            onClick={() => {
              onSelect(id);
            }}
          />
        ))}
      </div>
    ))}
  </div>
);
