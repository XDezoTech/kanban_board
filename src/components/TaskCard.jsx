
export default function TaskCard({
  task,
  columns,
  onEdit,
  onDelete,
  onMove,
  innerRef,
  draggableProps,
  dragHandleProps,
  isDragging,
}) {
  return (
    <article
      ref={innerRef}
      {...draggableProps}
      className={`task-card${isDragging ? ' task-card--dragging' : ''}`}
    >
      <div className="task-card__header">
        <span
          className="drag-handle"
          {...dragHandleProps}
          aria-label={`Drag ${task.title}`}
          title="Drag to move"
        >
          ⠿
        </span>
        <h3 className="task-card__title">{task.title}</h3>
      </div>

      {task.description ? (
        <p className="task-card__description">
          {task.description}
        </p>
      ) : null}

      <div className="task-card__meta">
        <span className={`badge badge--${task.priority}`}>
          {task.priority}
        </span>
        <span>{task.dueDate || 'No due date'}</span>
        <span className="task-card__assignee">
          {task.assignee || 'Unassigned'}
        </span>
      </div>

      <div className="task-card__footer">
        <label className="sr-only" htmlFor={`move-${task.id}`}>
          Move {task.title} to another column
        </label>

        <select
          id={`move-${task.id}`}
          className="task-card__move"
          value={task.status}
          onChange={e => onMove(task.id, e.target.value)}
        >
          {columns.map(c => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        <div className="task-card__actions">
          <button
            type="button"
            className="button button--ghost button--icon"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <i className="fa-solid fa-pen"></i>
          </button>

          <button
            type="button"
            className="button button--danger button--icon"
            onClick={() => onDelete(task)}
            title="Delete task"
            aria-label="Delete task"
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </article>
  );
}
