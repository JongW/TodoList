import { useState, useEffect } from 'react';
import { Note } from '../App';
import { Clock } from 'lucide-react';

interface NoteEditorProps {
  note: Note;
  onUpdateNote: (id: string, updates: Partial<Note>) => void;
}

export function NoteEditor({ note, onUpdateNote }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
  }, [note.id, note.title, note.content]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    onUpdateNote(note.id, { title: newTitle });
  };

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    onUpdateNote(note.id, { content: newContent });
  };

  const formatLastUpdated = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b bg-white">
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="text-3xl font-bold w-full focus:outline-none"
          placeholder="Note title..."
        />
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>Last updated: {formatLastUpdated(note.updatedAt)}</span>
        </div>
      </div>
      <div className="flex-1 p-6">
        <textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          className="w-full h-full resize-none focus:outline-none text-lg"
          placeholder="Start typing your note..."
        />
      </div>
    </div>
  );
}
