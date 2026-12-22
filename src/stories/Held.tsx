import { useState, type ReactNode } from 'react';

export interface HeldProps<Value> {
  initial: Value;
  children: (value: Value, onChange: (next: Value) => void) => ReactNode;
}

/** Holds a value for a story, so that a controlled part can be tried out. */
export const Held = <Value,>({ initial, children }: HeldProps<Value>) => {
  const [value, setValue] = useState(initial);
  return children(value, setValue);
};
