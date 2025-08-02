import { InferModel } from 'drizzle-orm';
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const notes = pgTable('notes', {
    id: serial('id').primaryKey(),
    content: text('content').notNull(),
    createdAt: timestamp('created_at', { mode: 'string' }).defaultNow(),
});

export type Note = InferModel<typeof notes>;
export type NewNote = InferModel<typeof notes, 'insert'>;
