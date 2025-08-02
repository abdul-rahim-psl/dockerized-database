import pool from './db';
import { Note, notes, NewNote } from './schema';

export async function getNotes(): Promise<Note[]> {
  try {
    const result = await pool.query('SELECT * FROM notes ORDER BY created_at DESC');
    return result.rows;
  } catch (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
}

export async function addNote(content: string): Promise<Note | null> {
  try {
    const result = await pool.query(
      'INSERT INTO notes (content) VALUES ($1) RETURNING *',
      [content]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error adding note:', error);
    return null;
  }
}
