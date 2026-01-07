import { X, Plus, Star, Trash2, Edit2, Check } from 'lucide-react';
import { useState } from 'react';

interface TagManagementProps {
  onClose: () => void;
  allTags: string[];
  favoriteTags: string[];
  onToggleFavoriteTag: (tag: string) => void;
  onDeleteTag: (tag: string) => void;
  onRenameTag: (oldTag: string, newTag: string) => void;
  onCreateTag: (tag: string, color: string) => void;
  getTagUsageCount: (tag: string) => number;
}

const COLOR_OPTIONS = [
  { name: 'Blue', value: 'bg-blue-500' },
  { name: 'Green', value: 'bg-green-500' },
  { name: 'Purple', value: 'bg-purple-500' },
  { name: 'Red', value: 'bg-red-500' },
  { name: 'Yellow', value: 'bg-yellow-500' },
  { name: 'Indigo', value: 'bg-indigo-500' },
  { name: 'Orange', value: 'bg-orange-500' },
  { name: 'Pink', value: 'bg-pink-500' },
  { name: 'Teal', value: 'bg-teal-500' },
  { name: 'Cyan', value: 'bg-cyan-500' },
  { name: 'Lime', value: 'bg-lime-500' },
  { name: 'Amber', value: 'bg-amber-500' },
  { name: 'Violet', value: 'bg-violet-500' },
  { name: 'Fuchsia', value: 'bg-fuchsia-500' },
  { name: 'Rose', value: 'bg-rose-500' },
  { name: 'Sky', value: 'bg-sky-500' },
  { name: 'Emerald', value: 'bg-emerald-500' },
  { name: 'Slate', value: 'bg-slate-500' },
];

export const TAG_COLORS: Record<string, string> = {
  work: 'bg-blue-500',
  personal: 'bg-green-500',
  shopping: 'bg-purple-500',
  health: 'bg-red-500',
  finance: 'bg-yellow-500',
  learning: 'bg-indigo-500',
  urgent: 'bg-orange-500',
  family: 'bg-pink-500',
  home: 'bg-teal-500',
  travel: 'bg-cyan-500',
  fitness: 'bg-lime-500',
  meetings: 'bg-amber-500',
  projects: 'bg-violet-500',
  ideas: 'bg-fuchsia-500',
  bills: 'bg-rose-500',
  goals: 'bg-sky-500',
  reading: 'bg-emerald-500',
  hobbies: 'bg-slate-500',
};

export function TagManagement({
  onClose,
  allTags,
  favoriteTags,
  onToggleFavoriteTag,
  onDeleteTag,
  onRenameTag,
  onCreateTag,
  getTagUsageCount,
}: TagManagementProps) {
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('bg-blue-500');
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleCreateTag = () => {
    if (newTagName.trim() && !allTags.includes(newTagName.toLowerCase().trim())) {
      onCreateTag(newTagName.toLowerCase().trim(), newTagColor);
      setNewTagName('');
      setNewTagColor('bg-blue-500');
    }
  };

  const handleStartEdit = (tag: string) => {
    setEditingTag(tag);
    setEditingName(tag);
  };

  const handleSaveEdit = () => {
    if (editingTag && editingName.trim() && editingName !== editingTag) {
      onRenameTag(editingTag, editingName.toLowerCase().trim());
    }
    setEditingTag(null);
    setEditingName('');
  };

  const handleCancelEdit = () => {
    setEditingTag(null);
    setEditingName('');
  };

  const getTagColor = (tag: string) => {
    return TAG_COLORS[tag.toLowerCase()] || 'bg-blue-500';
  };

  const sortedTags = [...allTags].sort((a, b) => {
    const aIsFavorite = favoriteTags.includes(a);
    const bIsFavorite = favoriteTags.includes(b);
    if (aIsFavorite && !bIsFavorite) return -1;
    if (!aIsFavorite && bIsFavorite) return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1a] rounded-xl shadow-2xl max-w-2xl w-full border border-[#2a2a2a] max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2a2a2a]">
          <div>
            <h2 className="text-xl font-semibold text-gray-100">Tag Management</h2>
            <p className="text-sm text-gray-500 mt-1">Create, edit, and organize your tags</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Create New Tag Section */}
        <div className="p-6 border-b border-[#2a2a2a]">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Create New Tag</h3>
          <div className="flex gap-2">
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="w-10 h-10 rounded-lg border-2 border-[#2a2a2a] hover:border-gray-600 transition-colors"
              >
                <div className={`w-full h-full rounded-md ${newTagColor}`} />
              </button>
              {showColorPicker && (
                <div className="absolute top-12 left-0 bg-[#2a2a2a] rounded-lg p-3 shadow-xl border border-[#333333] z-20">
                  <div className="grid grid-cols-6 gap-2">
                    {COLOR_OPTIONS.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => {
                          setNewTagColor(color.value);
                          setShowColorPicker(false);
                        }}
                        className="w-8 h-8 rounded hover:scale-110 transition-transform"
                        title={color.name}
                      >
                        <div className={`w-full h-full rounded ${color.value}`} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateTag();
              }}
              placeholder="Enter tag name..."
              className="flex-1 px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-100 placeholder-gray-600"
            />
            <button
              onClick={handleCreateTag}
              disabled={!newTagName.trim() || allTags.includes(newTagName.toLowerCase().trim())}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create
            </button>
          </div>
          {allTags.includes(newTagName.toLowerCase().trim()) && newTagName.trim() && (
            <p className="text-xs text-red-400 mt-2">This tag already exists</p>
          )}
        </div>

        {/* Tags List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-300">
              All Tags ({allTags.length})
            </h3>
            <div className="text-xs text-gray-500">
              {favoriteTags.length} favorites
            </div>
          </div>

          {sortedTags.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No tags yet. Create your first tag above.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {sortedTags.map((tag) => {
                const isFavorite = favoriteTags.includes(tag);
                const usageCount = getTagUsageCount(tag);
                const isEditing = editingTag === tag;

                return (
                  <div
                    key={tag}
                    className="flex items-center gap-3 p-3 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] hover:border-gray-700 transition-colors group"
                  >
                    {/* Color Indicator */}
                    <div className={`w-4 h-4 rounded-full ${getTagColor(tag)} flex-shrink-0`} />

                    {/* Tag Name */}
                    {isEditing ? (
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveEdit();
                          if (e.key === 'Escape') handleCancelEdit();
                        }}
                        className="flex-1 px-2 py-1 bg-[#1a1a1a] border border-indigo-500 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-100 text-sm"
                        autoFocus
                      />
                    ) : (
                      <span className="flex-1 text-gray-200 text-sm font-medium">{tag}</span>
                    )}

                    {/* Usage Count */}
                    <span className="text-xs text-gray-500 px-2 py-1 bg-[#2a2a2a] rounded">
                      {usageCount} {usageCount === 1 ? 'task' : 'tasks'}
                    </span>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      {isEditing ? (
                        <>
                          <button
                            onClick={handleSaveEdit}
                            className="p-1.5 hover:bg-green-900/30 rounded transition-colors"
                            title="Save"
                          >
                            <Check className="w-4 h-4 text-green-400" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors"
                            title="Cancel"
                          >
                            <X className="w-4 h-4 text-gray-400" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => onToggleFavoriteTag(tag)}
                            className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors opacity-0 group-hover:opacity-100"
                            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                          >
                            <Star
                              className={`w-4 h-4 ${
                                isFavorite
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-500'
                              }`}
                            />
                          </button>
                          <button
                            onClick={() => handleStartEdit(tag)}
                            className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors opacity-0 group-hover:opacity-100"
                            title="Edit tag"
                          >
                            <Edit2 className="w-4 h-4 text-gray-400" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete tag "${tag}"? It will be removed from ${usageCount} task(s).`)) {
                                onDeleteTag(tag);
                              }
                            }}
                            className="p-1.5 hover:bg-red-900/30 rounded transition-colors opacity-0 group-hover:opacity-100"
                            title="Delete tag"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#2a2a2a]">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-gray-200 text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
