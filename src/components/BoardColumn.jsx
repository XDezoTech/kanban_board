import TaskCard from './TaskCard.jsx';

export default function BoardColumn({ column, tasks, columns, onEdit, onDelete, onMove }) {
  return (
    <section className="column">
      <header className="column__header">
        <h2 className="column__title">{column.title}</h2>
        <span className="column__count">{tasks.length}</span>
      </header>
      <div className="column__list">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            columns={columns}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
      </div>
    </section>
  );
}