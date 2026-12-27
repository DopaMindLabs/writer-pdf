import type { ReactNode } from 'react';
import { Label } from '@dopamindlabs/writer-ui/Label';

export interface LabelledFieldProps {
  label: string;
  /** The one field that the label names. */
  children: ReactNode;
}

export const LabelledField = ({ label, children }: LabelledFieldProps) => (
  <Label tone="ink3" weight="regular" className="my-2.5 flex flex-col items-start text-caption">
    {label}
    {children}
  </Label>
);
