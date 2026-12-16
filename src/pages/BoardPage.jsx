import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import BoardColumn from '../components/BoardColumn.jsx';
import TaskForm from '../components/TaskForm.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterMenu from '../components/FilterMenu.jsx';
import { useBoard } from '../context/BoardContext.jsx';
import { filterTasks, getAssignees } from '../utils/taskHelpers.js';
import { DragDropContext } from '@hello-pangea/dnd';


const EMPTY_FILTERS = { priority: 'all', assignee: 'all', due: 'all' };

export default function BoardPage() {
  const { board, sortedColumns, addTask, updateTask, deleteTask, moveTask } = useBoard();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [taskForm, setTaskForm] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const assignees = useMemo(() => getAssignees(board.tasks), [board.tasks]);
  const activeFilterCount = useMemo(
    () => Object.keys(EMPTY_FILTERS).filter(k => filters[k] !== 'all').length,
    [filters]
  );
  const isFiltering = search.trim() !== '' || activeFilterCount > 0;

  const visibleTasks = useMemo(
    () => filterTasks(board.tasks, { search, ...filters }),
    [board.tasks, search, filters]
  );

  
  function handleSubmit(values) {
    if (taskForm?.task) updateTask(taskForm.task.id, values);
    else addTask(values);
    setTaskForm(null);
  }
  function handleDragEnd(result) {
  const { draggableId, source, destination } = result;
  if (!destination) return;
  if (source.droppableId === destination.droppableId && source.index === destination.index) return;
  moveTask(draggableId, destination.droppableId, destination.index);
}


  return (
    <div className="app">
      <Navbar />
      <main className="board-page">
        <header className="board-header">
          <div className="board-header__text">
            <h1>{board.title}</h1>
            <p>{board.description}</p>
          </div>
          <button type="button" className="button button--primary" onClick={() => setTaskForm({})}>+ New task</button>
        </header>
        <div className="board-toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <FilterMenu
            filters={filters}
            onChange={setFilters}
            assignees={assignees}
            onClear={() => setFilters(EMPTY_FILTERS)}
            activeCount={activeFilterCount}
          />
        </div>
        {isFiltering && visibleTasks.length === 0 ? (
          <div className="empty-state">
            <h2>No tasks match your search or filters</h2>
            <p>Try a different keyword, or clear the search and filters to see everything.</p>
            <button type="button" className="button button--primary" onClick={() => { setSearch(''); setFilters(EMPTY_FILTERS); }}>
              Clear search and filters
            </button>
          </div>
        ) : null}
        <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board-columns">
          {sortedColumns.map(column => (
            <BoardColumn
              key={column.id}
              column={column}
              columns={sortedColumns}
              tasks={visibleTasks.filter(t => t.status === column.id)}
              isDragDisabled={isFiltering}
              onEdit={task => setTaskForm({ task })}
              onDelete={setTaskToDelete}
              onMove={id =>
                moveTask(
                  id,
                  sortedColumns.find(
                    c => c.id !== board.tasks.find(t => t.id === id)?.status
                  )?.id,
                  0
                )
              }
            />
          ))}
        </div>
      </DragDropContext>
      </main>
      {taskForm ? (
        <TaskForm key={taskForm.task?.id || 'new'} task={taskForm.task} columns={sortedColumns} onSubmit={handleSubmit} onClose={() => setTaskForm(null)} />
      ) : null}
      {taskToDelete ? (
        <ConfirmDialog
          title="Delete task?"
          message={`"${taskToDelete.title}" will be permanently deleted.`}
          onConfirm={() => { deleteTask(taskToDelete.id); setTaskToDelete(null); }}
          onCancel={() => setTaskToDelete(null)}
        />
      ) : null}
    </div>
  );
}