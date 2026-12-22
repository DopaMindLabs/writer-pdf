import type { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  icon: LucideIcon;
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
        {group.map(({ id, icon: Icon, label: text }) => (
          <button
            key={id}
            type="button"
            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-1.5 text-left text-[13px] text-ink-2 hover:bg-paper-2 hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
            onClick={() => {
              onSelect(id);
            }}
          >
            <Icon aria-hidden="true" size={14} strokeWidth={1.5} className="shrink-0" />
            {text}
          </button>
        ))}
      </div>
    ))}
  </div>
);
