import { TodoItem } from './TodoItem';
import { Todo } from '../App';
import { ClipboardList } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onEditTodo: (id: string, text: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onUpdatePriority: (id: string, priority: 'high' | 'medium' | 'low' | 'none') => void;
  onUpdateTags: (id: string, tags: string[]) => void;
  allTags: string[];
}

export function TodoList({ 
  todos, 
  onToggleTodo, 
  onDeleteTodo, 
  onEditTodo, 
  onUpdateNotes, 
  onUpdatePriority,
  onUpdateTags,
  allTags,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="p-16 text-center text-gray-500">
        <ClipboardList className="w-16 h-16 mx-auto mb-4 opacity-30" />
        <p className="text-lg">No tasks found</p>
        <p className="text-sm mt-1">Add a task to get started</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-700">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
          onEdit={onEditTodo}
          onUpdateNotes={onUpdateNotes}
          onUpdatePriority={onUpdatePriority}
          onUpdateTags={onUpdateTags}
          allTags={allTags}
        />
      ))}
    </div>
  );
}
