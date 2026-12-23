import { z } from 'zod';
import { editSchema, keySchema, recordSchema, type Paper } from '@dopamindlabs/writer-pdf/library';

export const operationSchema = z.strictObject({
  key: keySchema,
  base: recordSchema,
  patch: editSchema,
  action: z.enum(['edit', 'create', 'delete']),
  confirmed: z.boolean(),
  conflict: recordSchema.nullable().optional(),
});
export type Operation = z.infer<typeof operationSchema>;
export interface Research {
  readonly paper: Paper;
  readonly queue: Operation[];
}
