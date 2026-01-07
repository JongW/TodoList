import { X, Download, FileText, Code } from 'lucide-react';
import { Todo } from '../App';
import ReactMarkdown from 'react-markdown';

interface ExportModalProps {
  onClose: () => void;
  todos: Todo[];
  selectedDate: Date;
}

export function ExportModal({ onClose, todos, selectedDate }: ExportModalProps) {
  const generateHTML = () => {
    const dateStr = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Tasks - ${dateStr}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      max-width: 800px;
      margin: 40px auto;
      padding: 20px;
      background: #f5f5f5;
    }
    h1 { color: #333; }
    .task {
      background: white;
      padding: 15px;
      margin: 10px 0;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .task.completed {
      opacity: 0.6;
    }
    .task-text {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .task.completed .task-text {
      text-decoration: line-through;
    }
    .priority {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      margin-right: 8px;
    }
    .priority-high { background: #fee; color: #c00; }
    .priority-medium { background: #ffc; color: #c80; }
    .priority-low { background: #eef; color: #08c; }
    .tag {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      background: #e8e8e8;
      margin-right: 4px;
    }
    .notes {
      margin-top: 10px;
      padding: 10px;
      background: #f9f9f9;
      border-left: 3px solid #4f46e5;
      font-size: 14px;
      color: #555;
    }
  </style>
</head>
<body>
  <h1>Tasks for ${dateStr}</h1>
  ${todos.map(todo => `
    <div class="task ${todo.completed ? 'completed' : ''}">
      <div class="task-text">${todo.completed ? '✓' : '○'} ${todo.text}</div>
      <div>
        ${todo.priority !== 'none' ? `<span class="priority priority-${todo.priority}">${todo.priority}</span>` : ''}
        ${todo.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      ${todo.notes ? `<div class="notes">${todo.notes.replace(/\n/g, '<br>')}</div>` : ''}
    </div>
  `).join('')}
</body>
</html>
    `.trim();

    return html;
  };

  const generateMarkdown = () => {
    const dateStr = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    let md = `# Tasks for ${dateStr}\n\n`;
    
    todos.forEach(todo => {
      md += `## ${todo.completed ? '[x]' : '[ ]'} ${todo.text}\n\n`;
      
      if (todo.priority !== 'none') {
        md += `**Priority:** ${todo.priority}\n\n`;
      }
      
      if (todo.tags.length > 0) {
        md += `**Tags:** ${todo.tags.join(', ')}\n\n`;
      }
      
      if (todo.notes) {
        md += `${todo.notes}\n\n`;
      }
      
      md += '---\n\n';
    });

    return md;
  };

  const generateJSON = () => {
    return JSON.stringify(todos, null, 2);
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportHTML = () => {
    const html = generateHTML();
    const dateStr = selectedDate.toISOString().split('T')[0];
    downloadFile(html, `tasks-${dateStr}.html`, 'text/html');
  };

  const handleExportMarkdown = () => {
    const md = generateMarkdown();
    const dateStr = selectedDate.toISOString().split('T')[0];
    downloadFile(md, `tasks-${dateStr}.md`, 'text/markdown');
  };

  const handleExportJSON = () => {
    const json = generateJSON();
    const dateStr = selectedDate.toISOString().split('T')[0];
    downloadFile(json, `tasks-${dateStr}.json`, 'application/json');
  };

  const handleExportPDF = () => {
    // For PDF, we'll create an HTML version and let the user print to PDF
    const html = generateHTML();
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(html);
      newWindow.document.close();
      setTimeout(() => {
        newWindow.print();
      }, 250);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1a] rounded-xl shadow-2xl max-w-md w-full border border-[#2a2a2a]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2a2a2a]">
          <h2 className="text-xl font-semibold text-gray-100">Export Tasks</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <p className="text-sm text-gray-400 mb-4">
            Export {todos.length} task{todos.length !== 1 ? 's' : ''} from {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>

          <button
            onClick={handleExportHTML}
            className="w-full flex items-center gap-3 px-4 py-3 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-left"
          >
            <Code className="w-5 h-5 text-orange-400" />
            <div>
              <div className="text-sm font-medium text-gray-100">Export as HTML</div>
              <div className="text-xs text-gray-400">Styled web page</div>
            </div>
          </button>

          <button
            onClick={handleExportMarkdown}
            className="w-full flex items-center gap-3 px-4 py-3 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-left"
          >
            <FileText className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-sm font-medium text-gray-100">Export as Markdown</div>
              <div className="text-xs text-gray-400">Plain text with formatting</div>
            </div>
          </button>

          <button
            onClick={handleExportJSON}
            className="w-full flex items-center gap-3 px-4 py-3 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-left"
          >
            <Code className="w-5 h-5 text-green-400" />
            <div>
              <div className="text-sm font-medium text-gray-100">Export as JSON</div>
              <div className="text-xs text-gray-400">Structured data format</div>
            </div>
          </button>

          <button
            onClick={handleExportPDF}
            className="w-full flex items-center gap-3 px-4 py-3 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-left"
          >
            <Download className="w-5 h-5 text-red-400" />
            <div>
              <div className="text-sm font-medium text-gray-100">Print to PDF</div>
              <div className="text-xs text-gray-400">Open print dialog</div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#2a2a2a]">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg transition-colors text-gray-200 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}