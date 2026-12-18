import { createContext, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

import {
  DEFAULT_COLUMNS,
  INITIAL_TASKS,
  PRIORITIES,
  generateId,
} from '../utils/taskHelpers.js';

const BoardContext = createContext(null);

const INITIAL_BOARD = {
  title: 'Boardly Launch',
  description: 'Plan, build, and ship the Boardly Kanban experience.',
  columns: DEFAULT_COLUMNS,
  tasks: INITIAL_TASKS,
};

export function BoardProvider({ children }) {
  const [board, setBoard] = useLocalStorage('boardly-v1', INITIAL_BOARD);


  const sortedColumns = useMemo(
    () => [...board.columns].sort((a, b) => a.order - b.order),
    [board.columns]
  );

  function addTask(data) {
    setBoard(prev => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: generateId('task'),
          title: data.title.trim(),
          description: (data.description || '').trim(),
          status: data.status,
          priority: PRIORITIES.includes(data.priority) ? data.priority : 'medium',
          assignee: (data.assignee || '').trim(),
          dueDate: data.dueDate || '',
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  }

  function updateTask(id, patch) {
    setBoard(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === id ? { ...task, ...patch } : task
      ),
    }));
  }

  function deleteTask(id) {
    setBoard(prev => ({ ...prev, tasks: prev.tasks.filter(task => task.id !== id) }));
  }
  function moveTask(id, newStatus) {
  setBoard(prev => ({
    ...prev,
    tasks: prev.tasks.map(task =>
      task.id === id ? { ...task, status: newStatus } : task
    ),
  }));
}
  const value = useMemo(
    () => ({ board, sortedColumns, addTask, updateTask, deleteTask,moveTask }),
    [board, sortedColumns]
  );

  
  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error('useBoard must be inside BoardProvider');
  return ctx;
}
function moveTask(id, toColumnId, toIndex) {
  setBoard(prev => {
    const byColumn = new Map(prev.columns.map(c => [c.id, []]));
    prev.tasks.forEach(t => {
      if (byColumn.has(t.status)) byColumn.get(t.status).push(t);
    });

    let moving = null;
    byColumn.forEach(list => {
      const i = list.findIndex(t => t.id === id);
      if (i !== -1) [moving] = list.splice(i, 1);
    });
    if (!moving) return prev;

    const target = byColumn.get(toColumnId);
    if (!target) return prev;
    const insertAt = Math.max(0, Math.min(toIndex, target.length));
    target.splice(insertAt, 0, { ...moving, status: toColumnId });

    const sorted = [...prev.columns].sort((a, b) => a.order - b.order);
    const tasks = [];
    sorted.forEach(c => tasks.push(...(byColumn.get(c.id) || [])));

    return { ...prev, tasks };
  });
}