import { Draggable, Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard.jsx';

export default function BoardColumn({ column, tasks, columns, isDragDisabled, onEdit, onDelete, onMove }) {
  return (
    <section className="column">
      <header className="column__header">
        <h2 className="column__title">{column.title}</h2>
        <span className="column__count">{tasks.length}</span>
      </header>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column__list${snapshot.isDraggingOver ? ' column__list--over' : ''}`}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index} isDragDisabled={isDragDisabled}>
                {(dragProvided, dragSnapshot) => (
                  <TaskCard
                    task={task}
                    columns={columns}
                    innerRef={dragProvided.innerRef}
                    draggableProps={dragProvided.draggableProps}
                    dragHandleProps={dragProvided.dragHandleProps}
                    isDragging={dragSnapshot.isDragging}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onMove={onMove}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            {tasks.length === 0 ? <p className="column__empty">No tasks yet.</p> : null}
          </div>
        )}
      </Droppable>
    </section>
  );
}