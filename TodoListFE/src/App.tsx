import { useState } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Sidebar } from './components/Sidebar';
import { LoginModal } from './components/LoginModal';
import { DateNavigation } from './components/DateNavigation';
import { ExportModal } from './components/ExportModal';
import { TagManagement, TAG_COLORS } from './components/TagManagement';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  notes?: string;
  date: string; // Format: YYYY-MM-DD
  priority: 'high' | 'medium' | 'low' | 'none';
  tags: string[];
}

export interface User {
  email: string;
  name: string;
}

export type FilterType = 'all' | 'active' | 'completed';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [favoriteTags, setFavoriteTags] = useState<string[]>(['work', 'personal']);
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: '1',
      text: 'Welcome to your todo list!',
      completed: false,
      createdAt: new Date('2026-01-06T09:00:00'),
      notes: '**You can add detailed notes** to any task by clicking the note icon.\n\nNotes support **markdown** formatting:\n- Bold text\n- *Italic text*\n- Lists\n- And more!',
      date: '2026-01-06',
      priority: 'high',
      tags: ['welcome'],
    },
    {
      id: '2',
      text: 'Click the checkbox to mark tasks as complete',
      completed: true,
      createdAt: new Date('2026-01-06T09:15:00'),
      date: '2026-01-06',
      priority: 'medium',
      tags: [],
    },
    {
      id: '3',
      text: 'Double-click a task to edit it',
      completed: false,
      createdAt: new Date('2026-01-06T09:30:00'),
      notes: 'This feature makes it easy to quickly update your tasks.',
      date: '2026-01-06',
      priority: 'low',
      tags: ['tutorial'],
    },
  ]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showTagManagement, setShowTagManagement] = useState(false);

  const handleLogin = (email: string, password: string, name?: string) => {
    // Mock login - in a real app, this would authenticate with a backend
    const newUser: User = {
      email: email,
      name: name || email.split('@')[0],
    };
    setUser(newUser);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAddTodo = (text: string) => {
    const selectedDateStr = selectedDate.toISOString().split('T')[0];
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
      date: selectedDateStr,
      priority: 'none',
      tags: [],
    };
    setTodos([newTodo, ...todos]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEditTodo = (id: string, text: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    ));
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, notes } : todo
    ));
  };

  const handleUpdatePriority = (id: string, priority: 'high' | 'medium' | 'low' | 'none') => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, priority } : todo
    ));
  };

  const handleUpdateTags = (id: string, tags: string[]) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, tags } : todo
    ));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed || todo.date !== selectedDateStr));
  };

  const selectedDateStr = selectedDate.toISOString().split('T')[0];
  
  // Filter todos by selected date
  let todosForSelectedDate = todos.filter(todo => todo.date === selectedDateStr);

  // Apply tag filters
  if (selectedTags.length > 0) {
    todosForSelectedDate = todosForSelectedDate.filter(todo =>
      selectedTags.some(tag => todo.tags.includes(tag))
    );
  }

  // Apply priority filters
  if (selectedPriorities.length > 0) {
    todosForSelectedDate = todosForSelectedDate.filter(todo =>
      selectedPriorities.includes(todo.priority)
    );
  }

  const filteredTodos = todosForSelectedDate.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter(todo => todo.date === selectedDateStr && !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.date === selectedDateStr && todo.completed).length;
  const allTodosCount = todos.filter(todo => todo.date === selectedDateStr).length;
  
  // Get all unique dates that have todos
  const datesWithTodos = Array.from(new Set(todos.map(todo => todo.date)));
  
  // Get all unique tags
  const allTags = Array.from(new Set(todos.flatMap(todo => todo.tags)));

  const toggleFavoriteTag = (tag: string) => {
    if (favoriteTags.includes(tag)) {
      setFavoriteTags(favoriteTags.filter(t => t !== tag));
    } else {
      setFavoriteTags([...favoriteTags, tag]);
    }
  };

  const handleDeleteTag = (tag: string) => {
    // Remove tag from all todos
    setTodos(todos.map(todo => ({
      ...todo,
      tags: todo.tags.filter(t => t !== tag)
    })));
    // Remove from favorites
    setFavoriteTags(favoriteTags.filter(t => t !== tag));
    // Remove from selected tags
    setSelectedTags(selectedTags.filter(t => t !== tag));
  };

  const handleRenameTag = (oldTag: string, newTag: string) => {
    // Update tag in all todos
    setTodos(todos.map(todo => ({
      ...todo,
      tags: todo.tags.map(t => t === oldTag ? newTag : t)
    })));
    // Update in favorites
    setFavoriteTags(favoriteTags.map(t => t === oldTag ? newTag : t));
    // Update in selected tags
    setSelectedTags(selectedTags.map(t => t === oldTag ? newTag : t));
    // Update TAG_COLORS if the old tag had a color
    if (TAG_COLORS[oldTag]) {
      TAG_COLORS[newTag] = TAG_COLORS[oldTag];
      delete TAG_COLORS[oldTag];
    }
  };

  const handleCreateTag = (tag: string, color: string) => {
    // Store the color in TAG_COLORS
    TAG_COLORS[tag] = color;
  };

  const getTagUsageCount = (tag: string) => {
    return todos.filter(todo => todo.tags.includes(tag)).length;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left Sidebar */}
      <Sidebar
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        currentFilter={filter}
        onFilterChange={setFilter}
        activeTodosCount={activeTodosCount}
        completedTodosCount={completedTodosCount}
        allTodosCount={allTodosCount}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        datesWithTodos={datesWithTodos}
        selectedTags={selectedTags}
        onTagsChange={setSelectedTags}
        allTags={allTags}
        favoriteTags={favoriteTags}
        onToggleFavoriteTag={toggleFavoriteTag}
        selectedPriorities={selectedPriorities}
        onPrioritiesChange={setSelectedPriorities}
        onExport={() => setShowExportModal(true)}
        onManageTags={() => setShowTagManagement(true)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Date Navigation */}
        <DateNavigation 
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        {/* Input Section */}
        <div className="px-4 pt-4 pb-3 bg-[#1a1a1a] border-b border-[#2a2a2a]">
          <TodoInput onAddTodo={handleAddTodo} />
        </div>

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto bg-[#121212]">
          <TodoList
            todos={filteredTodos}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
            onEditTodo={handleEditTodo}
            onUpdateNotes={handleUpdateNotes}
            onUpdatePriority={handleUpdatePriority}
            onUpdateTags={handleUpdateTags}
            allTags={allTags}
          />
        </div>

        {/* Footer Stats */}
        {allTodosCount > 0 && (
          <div className="px-4 py-3 bg-[#1a1a1a] border-t border-[#2a2a2a] flex items-center justify-between">
            <span className="text-sm text-gray-400">
              {activeTodosCount} {activeTodosCount === 1 ? 'task' : 'tasks'} remaining
            </span>
            {completedTodosCount > 0 && (
              <button
                onClick={handleClearCompleted}
                className="px-3 py-1.5 text-sm bg-red-900/30 text-red-400 rounded-lg hover:bg-red-900/50 transition-colors"
              >
                Clear completed
              </button>
            )}
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal
          onClose={() => setShowExportModal(false)}
          todos={filteredTodos}
          selectedDate={selectedDate}
        />
      )}

      {/* Tag Management Modal */}
      {showTagManagement && (
        <TagManagement
          onClose={() => setShowTagManagement(false)}
          allTags={allTags}
          favoriteTags={favoriteTags}
          onToggleFavoriteTag={toggleFavoriteTag}
          onDeleteTag={handleDeleteTag}
          onRenameTag={handleRenameTag}
          onCreateTag={handleCreateTag}
          getTagUsageCount={getTagUsageCount}
        />
      )}
    </div>
  );
}