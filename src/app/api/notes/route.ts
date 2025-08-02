import { NextRequest, NextResponse } from 'next/server';
import { addNote, getNotes } from '@/lib/db/actions';

export async function GET() {
  try {
    const notes = await getNotes();
    return NextResponse.json(notes);
  } catch (error) {
    console.error('Error in GET /api/notes:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json();
    
    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }
    
    const note = await addNote(content);
    console.log('Added note:', note);
    
    if (!note) {
      return NextResponse.json({ error: 'Failed to add note' }, { status: 500 });
    }
    
    return NextResponse.json(note);
  } catch (error) {
    console.error('Error in POST /api/notes:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
