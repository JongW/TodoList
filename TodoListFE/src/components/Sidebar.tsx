import { CheckCircle2, Circle, List, Tag, Download, LogIn, LogOut, User, Flag, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { FilterType, User as UserType } from '../App';
import { Calendar } from './Calendar';
import { useState } from 'react';

interface SidebarProps {
  user: UserType | null;
  onLogin: () => void;
  onLogout: () => void;
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodosCount: number;
  completedTodosCount: number;
  allTodosCount: number;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  datesWithTodos: string[];
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  allTags: string[];
  favoriteTags: string[];
  onToggleFavoriteTag: (tag: string) => void;
  selectedPriorities: string[];
  onPrioritiesChange: (priorities: string[]) => void;
  onExport: () => void;
  onManageTags: () => void;
}

const TAG_COLORS: Record<string, string> = {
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

const PRIORITIES = [
  { id: 'high', label: 'High', color: 'bg-red-500', textColor: 'text-red-400' },
  { id: 'medium', label: 'Medium', color: 'bg-yellow-500', textColor: 'text-yellow-400' },
  { id: 'low', label: 'Low', color: 'bg-blue-500', textColor: 'text-blue-400' },
];

export function Sidebar({
  user,
  onLogin,
  onLogout,
  currentFilter,
  onFilterChange,
  activeTodosCount,
  completedTodosCount,
  allTodosCount,
  selectedDate,
  onDateChange,
  datesWithTodos,
  selectedTags,
  onTagsChange,
  allTags,
  favoriteTags,
  onToggleFavoriteTag,
  selectedPriorities,
  onPrioritiesChange,
  onExport,
  onManageTags,
}: SidebarProps) {
  const [showAllTags, setShowAllTags] = useState(false);
  
  const navItems = [
    {
      id: 'all' as FilterType,
      label: 'All',
      icon: List,
      count: allTodosCount,
    },
    {
      id: 'active' as FilterType,
      label: 'Active',
      icon: Circle,
      count: activeTodosCount,
    },
    {
      id: 'completed' as FilterType,
      label: 'Completed',
      icon: CheckCircle2,
      count: completedTodosCount,
    },
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter(t => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  const togglePriority = (priority: string) => {
    if (selectedPriorities.includes(priority)) {
      onPrioritiesChange(selectedPriorities.filter(p => p !== priority));
    } else {
      onPrioritiesChange([...selectedPriorities, priority]);
    }
  };

  const getTagColor = (tag: string, index: number) => {
    if (TAG_COLORS[tag.toLowerCase()]) {
      return TAG_COLORS[tag.toLowerCase()];
    }
    // Generate a consistent color based on tag name
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 'bg-yellow-500', 
                   'bg-indigo-500', 'bg-pink-500', 'bg-teal-500', 'bg-orange-500', 'bg-cyan-500'];
    const hash = tag.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  const favoriteTagsList = allTags.filter(tag => favoriteTags.includes(tag));
  const otherTagsList = allTags.filter(tag => !favoriteTags.includes(tag));

  return (
    <div className="w-64 bg-[#1a1a1a] border-r border-[#2a2a2a] flex flex-col h-screen">
      {/* User Section */}
      <div className="p-3 border-b border-[#2a2a2a]">
        {user ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-gray-200 truncate">{user.name}</div>
                <div className="text-[10px] text-gray-500 truncate">{user.email}</div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors flex-shrink-0"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        ) : (
          <button
            onClick={onLogin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 rounded transition-colors text-white text-xs font-medium"
          >
            <LogIn className="w-3.5 h-3.5" />
            Sign In
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Views Section */}
        <div className="p-3 border-b border-[#2a2a2a]">
          <h2 className="text-[10px] font-semibold text-gray-500 uppercase mb-2 px-2">Views</h2>
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentFilter === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onFilterChange(item.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded transition-colors text-xs ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#2a2a2a] text-gray-500'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Priority Filters */}
        <div className="p-3 border-b border-[#2a2a2a]">
          <h2 className="text-[10px] font-semibold text-gray-500 uppercase mb-2 px-2 flex items-center gap-1.5">
            <Flag className="w-3 h-3" />
            Priority
          </h2>
          <div className="space-y-0.5">
            {PRIORITIES.map((priority) => {
              const isSelected = selectedPriorities.includes(priority.id);
              
              return (
                <button
                  key={priority.id}
                  onClick={() => togglePriority(priority.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors text-xs ${
                    isSelected
                      ? 'bg-[#2a2a2a]'
                      : 'hover:bg-[#2a2a2a]/50'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${priority.color}`} />
                  <span className={`flex-1 text-left ${isSelected ? priority.textColor : 'text-gray-500'}`}>
                    {priority.label}
                  </span>
                  {isSelected && (
                    <div className="w-1 h-1 bg-indigo-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorite Tags */}
        {favoriteTagsList.length > 0 && (
          <div className="p-3 border-b border-[#2a2a2a]">
            <h2 className="text-[10px] font-semibold text-gray-500 uppercase mb-2 px-2 flex items-center gap-1.5">
              <Star className="w-3 h-3" />
              Favorite Tags
            </h2>
            <div className="space-y-0.5">
              {favoriteTagsList.map((tag, index) => {
                const isSelected = selectedTags.includes(tag);
                
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors text-xs group ${
                      isSelected
                        ? 'bg-[#2a2a2a]'
                        : 'hover:bg-[#2a2a2a]/50'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${getTagColor(tag, index)}`} />
                    <span className={`flex-1 text-left truncate ${isSelected ? 'text-gray-200' : 'text-gray-500'}`}>
                      {tag}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavoriteTag(tag);
                      }}
                      className="opacity-0 group-hover:opacity-100"
                    >
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    </button>
                    {isSelected && (
                      <div className="w-1 h-1 bg-indigo-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* All Tags */}
        <div className="p-3 border-b border-[#2a2a2a]">
          <button
            onClick={() => setShowAllTags(!showAllTags)}
            className="w-full flex items-center justify-between mb-2 px-2 text-[10px] font-semibold text-gray-500 uppercase hover:text-gray-400 transition-colors"
          >
            <div className="flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              All Tags ({allTags.length})
            </div>
            {showAllTags ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          {showAllTags && (
            <div className="space-y-0.5 max-h-48 overflow-y-auto">
              {otherTagsList.map((tag, index) => {
                const isSelected = selectedTags.includes(tag);
                const isFavorite = favoriteTags.includes(tag);
                
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors text-xs group ${
                      isSelected
                        ? 'bg-[#2a2a2a]'
                        : 'hover:bg-[#2a2a2a]/50'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${getTagColor(tag, index)}`} />
                    <span className={`flex-1 text-left truncate ${isSelected ? 'text-gray-200' : 'text-gray-500'}`}>
                      {tag}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavoriteTag(tag);
                      }}
                      className="opacity-0 group-hover:opacity-100"
                    >
                      <Star className={`w-3 h-3 ${isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`} />
                    </button>
                    {isSelected && (
                      <div className="w-1 h-1 bg-indigo-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Calendar Section */}
        <div className="p-3">
          <h2 className="text-[10px] font-semibold text-gray-500 uppercase mb-2 px-2">Calendar</h2>
          <Calendar
            selectedDate={selectedDate}
            onDateChange={onDateChange}
            datesWithTodos={datesWithTodos}
          />
        </div>
      </div>

      {/* Export Button */}
      <div className="p-3 border-t border-[#2a2a2a] space-y-2">
        <button
          onClick={onManageTags}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#2a2a2a] hover:bg-[#333333] rounded transition-colors text-gray-300 text-xs"
        >
          <Tag className="w-3.5 h-3.5" />
          <span className="font-medium">Manage Tags</span>
        </button>
        <button
          onClick={onExport}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#2a2a2a] hover:bg-[#333333] rounded transition-colors text-gray-300 text-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="font-medium">Export</span>
        </button>
      </div>
    </div>
  );
}