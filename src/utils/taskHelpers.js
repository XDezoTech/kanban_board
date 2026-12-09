export const PRIORITIES = ['low', 'medium', 'high'];

export const DEFAULT_COLUMNS = [
  { id: 'backlog', title: 'Backlog', order: 0 },
  { id: 'todo', title: 'To Do', order: 1 },
  { id: 'in-progress', title: 'In Progress', order: 2 },
  { id: 'review', title: 'Review', order: 3 },
  { id: 'done', title: 'Done', order: 4 },
];

export function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const INITIAL_TASKS = [
  { id: 't1', title: 'Set up Vite', description: 'Confirm dev server runs.', priority: 'high', status: 'backlog', dueDate: '2026-11-25', assignee: 'Akash', createdAt: new Date().toISOString() },
  { id: 't2', title: 'Sketch board layout', description: 'Plan the navbar and columns.', priority: 'medium', status: 'backlog', dueDate: '', assignee: 'Adhikari', createdAt: new Date().toISOString() },
  { id: 't3', title: 'Build TaskForm', description: 'Create task modal with validation.', priority: 'high', status: 'todo', dueDate: '2026-11-28', assignee: 'Akash', createdAt: new Date().toISOString() },
  { id: 't4', title: 'Review keyboard nav', description: 'Check focus order.', priority: 'medium', status: 'review', dueDate: '', assignee: 'Sagar', createdAt: new Date().toISOString() },
  { id: 't5', title: 'Publish README', description: 'Document setup and features.', priority: 'low', status: 'done', dueDate: '', assignee: 'Sagar', createdAt: new Date().toISOString() },
];

export function filterTasks(tasks, { search = '', priority = 'all', assignee = 'all', due = 'all' } = {}) {
  const term = search.trim().toLowerCase();
  const today = new Date().toISOString().slice(0, 10);

  return tasks.filter(task => {
    if (term) {
      const haystack = `${task.title} ${task.description || ''}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    if (priority !== 'all' && task.priority !== priority) return false;
    if (assignee !== 'all') {
      if (assignee === 'unassigned') {
        if ((task.assignee || '').trim()) return false;
      } else if (task.assignee !== assignee) return false;
    }
    if (due !== 'all') {
      if (due === 'none') { if (task.dueDate) return false; }
      else {
        if (!task.dueDate) return false;
        if (due === 'overdue' && !(task.dueDate < today)) return false;
        if (due === 'today' && task.dueDate !== today) return false;
        if (due === 'week') {
          const diff = (new Date(task.dueDate) - new Date(today)) / 86400000;
          if (diff < 0 || diff > 7) return false;
        }
      }
    }
    return true;
  });
}
export function getAssignees(tasks) {
  const set = new Set();
  tasks.forEach(t => { const n = (t.assignee || '').trim(); if (n) set.add(n); });
  return Array.from(set).sort();
}