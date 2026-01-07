import { useState } from 'react';
import { Todo } from '../App';
import { Trash2, Check, StickyNote, ChevronDown, ChevronUp, Flag, Tag as TagIcon, X, Plus } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onUpdatePriority: (id: string, priority: 'high' | 'medium' | 'low' | 'none') => void;
  onUpdateTags: (id: string, tags: string[]) => void;
  allTags: string[];
}

const PRESET_TAGS = ['work', 'personal', 'shopping', 'health', 'finance', 'learning'];

const TAG_COLORS: Record<string, string> = {
  work: 'bg-blue-500',
  personal: 'bg-green-500',
  shopping: 'bg-purple-500',
  health: 'bg-red-500',
  finance: 'bg-yellow-500',
  learning: 'bg-indigo-500',
};

export function TodoItem({ 
  todo, 
  onToggle, 
  onDelete, 
  onEdit, 
  onUpdateNotes, 
  onUpdatePriority,
  onUpdateTags,
  allTags,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [showNotes, setShowNotes] = useState(false);
  const [notesText, setNotesText] = useState(todo.notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);
  const [showTagMenu, setShowTagMenu] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');
  const [showNewTagInput, setShowNewTagInput] = useState(false);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNotes = e.target.value;
    setNotesText(newNotes);
    onUpdateNotes(todo.id, newNotes);
  };

  const toggleTag = (tag: string) => {
    if (todo.tags.includes(tag)) {
      onUpdateTags(todo.id, todo.tags.filter(t => t !== tag));
    } else {
      onUpdateTags(todo.id, [...todo.tags, tag]);
    }
  };

  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500',
    none: 'bg-gray-600',
  };

  const priorityLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    none: 'None',
  };

  return (
    <div className="group hover:bg-gray-700/30 transition-colors">
      <div className="p-3">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(todo.id)}
            className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all mt-0.5 ${
              todo.completed
                ? 'bg-indigo-600 border-indigo-600'
                : 'border-gray-500 hover:border-indigo-500'
            }`}
          >
            {todo.completed && <Check className="w-3.5 h-3.5 text-white" />}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Text */}
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                className="w-full px-2 py-1 bg-gray-700 border border-indigo-500 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-100"
                autoFocus
              />
            ) : (
              <span
                onDoubleClick={handleDoubleClick}
                className={`block cursor-pointer transition-all ${
                  todo.completed
                    ? 'line-through text-gray-500'
                    : 'text-gray-200'
                }`}
              >
                {todo.text}
              </span>
            )}

            {/* Tags and Priority */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {/* Priority Badge */}
              {todo.priority !== 'none' && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-700 rounded text-xs">
                  <div className={`w-2 h-2 rounded-full ${priorityColors[todo.priority]}`} />
                  <span className="text-gray-300">{priorityLabels[todo.priority]}</span>
                </div>
              )}

              {/* Tags */}
              {todo.tags.map(tag => (
                <div
                  key={tag}
                  className="flex items-center gap-1 px-2 py-0.5 bg-gray-700 rounded text-xs"
                >
                  <div className={`w-2 h-2 rounded-full ${TAG_COLORS[tag] || 'bg-gray-500'}`} />
                  <span className="text-gray-300">{tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Priority Button */}
            <div className="relative">
              <button
                onClick={() => setShowPriorityMenu(!showPriorityMenu)}
                className="p-1.5 rounded transition-all opacity-0 group-hover:opacity-100 hover:bg-gray-600"
                title="Set priority"
              >
                <Flag className={`w-4 h-4 ${todo.priority !== 'none' ? 'text-yellow-400' : 'text-gray-400'}`} />
              </button>
              {showPriorityMenu && (
                <div className="absolute right-0 mt-1 bg-gray-700 rounded-lg shadow-xl border border-gray-600 py-1 z-10 min-w-[120px]">
                  {(['high', 'medium', 'low', 'none'] as const).map(priority => (
                    <button
                      key={priority}
                      onClick={() => {
                        onUpdatePriority(todo.id, priority);
                        setShowPriorityMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-gray-600 text-sm text-gray-200"
                    >
                      <div className={`w-2 h-2 rounded-full ${priorityColors[priority]}`} />
                      {priorityLabels[priority]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tag Button */}
            <div className="relative">
              <button
                onClick={() => setShowTagMenu(!showTagMenu)}
                className="p-1.5 rounded transition-all opacity-0 group-hover:opacity-100 hover:bg-gray-600"
                title="Add tags"
              >
                <TagIcon className={`w-4 h-4 ${todo.tags.length > 0 ? 'text-purple-400' : 'text-gray-400'}`} />
              </button>
              {showTagMenu && (
                <div className="absolute right-0 mt-1 bg-gray-700 rounded-lg shadow-xl border border-gray-600 py-1 z-10 min-w-[140px]">
                  {PRESET_TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-gray-600 text-sm text-gray-200"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${TAG_COLORS[tag]}`} />
                        {tag}
                      </div>
                      {todo.tags.includes(tag) && (
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      )}
                    </button>
                  ))}
                  {showNewTagInput && (
                    <div className="px-3 py-1.5 border-t border-gray-600">
                      <input
                        type="text"
                        value={newTagInput}
                        onChange={(e) => setNewTagInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && newTagInput.trim()) {
                            toggleTag(newTagInput.trim().toLowerCase());
                            setNewTagInput('');
                            setShowNewTagInput(false);
                          }
                          if (e.key === 'Escape') {
                            setNewTagInput('');
                            setShowNewTagInput(false);
                          }
                        }}
                        placeholder="Type tag name..."
                        className="w-full bg-gray-900 text-xs text-gray-300 focus:outline-none rounded px-2 py-1"
                        autoFocus
                      />
                    </div>
                  )}
                  {!showNewTagInput && (
                    <button
                      onClick={() => setShowNewTagInput(true)}
                      className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-gray-600 text-sm text-gray-200"
                    >
                      <div className="flex items-center gap-2">
                        <Plus className="w-2 h-2 text-gray-400" />
                        Add new tag
                      </div>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Notes Button */}
            <button
              onClick={() => {
                setShowNotes(!showNotes);
                if (!showNotes && !todo.notes) {
                  setIsEditingNotes(true);
                }
              }}
              className={`p-1.5 rounded transition-all ${
                todo.notes || showNotes
                  ? 'text-indigo-400 bg-indigo-900/30'
                  : 'opacity-0 group-hover:opacity-100 text-gray-400 hover:bg-gray-600'
              }`}
              title={showNotes ? 'Hide notes' : 'Add notes'}
            >
              {showNotes ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <StickyNote className="w-4 h-4" />
              )}
            </button>

            {/* Delete Button */}
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-900/30 rounded transition-all"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      {showNotes && (
        <div className="px-3 pb-3">
          <div className="ml-8 bg-gray-800 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between p-2 border-b border-gray-700">
              <div className="flex items-center gap-2">
                <StickyNote className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs text-gray-400">Notes</span>
              </div>
              <button
                onClick={() => setIsEditingNotes(!isEditingNotes)}
                className="text-xs text-indigo-400 hover:text-indigo-300"
              >
                {isEditingNotes ? 'Preview' : 'Edit'}
              </button>
            </div>
            <div className="p-3">
              {isEditingNotes ? (
                <textarea
                  value={notesText}
                  onChange={handleNotesChange}
                  placeholder="Add detailed notes here... (Markdown supported)"
                  className="w-full bg-gray-900 text-sm text-gray-300 resize-none focus:outline-none rounded p-2 min-h-[100px] font-mono"
                  rows={5}
                />
              ) : (
                <div className="prose prose-invert prose-sm max-w-none">
                  {notesText ? (
                    <ReactMarkdown className="text-gray-300 text-sm">
                      {notesText}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-gray-500 text-sm italic">No notes yet. Click "Edit" to add notes.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}