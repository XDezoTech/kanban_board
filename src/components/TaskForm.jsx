import { useRef, useState } from 'react';
import Modal from './Modal.jsx';
import { PRIORITIES } from '../utils/taskHelpers.js';

export default function TaskForm({ task, columns, onSubmit, onClose }) {
  const [values, setValues] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || columns[0]?.id || '',
    priority: task?.priority || 'medium',
    assignee: task?.assignee || '',
    dueDate: task?.dueDate || '',
  });
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function update(field, value) {
    setValues(prev => ({ ...prev, [field]: value }));
    setErrors(prev => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  function validate() {
    const next = {};
    if (!values.title.trim()) next.title = 'Title is required.';
    else if (values.title.trim().length > 120) next.title = 'Title must be 120 characters or fewer.';
    if (!values.status) next.status = 'Choose a column.';
    if (!PRIORITIES.includes(values.priority)) next.priority = 'Choose a priority.';
    if (values.assignee.trim().length > 40) next.assignee = 'Assignee must be 40 characters or fewer.';
    if (values.dueDate && Number.isNaN(new Date(`${values.dueDate}T00:00:00`).getTime())) {
      next.dueDate = 'Enter a valid date.';
    }
    return next;
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = ['title', 'status', 'priority', 'assignee', 'dueDate'].find(f => nextErrors[f]);
      if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    onSubmit({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      assignee: values.assignee.trim(),
    });
  }

  return (
    <Modal title={task ? 'Edit task' : 'Create task'} onClose={onClose}>
      <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="task-title">Title <span className="required">*</span></label>
          <input
            id="task-title" name="title" value={values.title}
            onChange={e => update('title', e.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error' : undefined}
            autoComplete="off"
          />
          {errors.title ? <p className="field__error" id="title-error">{errors.title}</p> : null}
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="task-status">Column <span className="required">*</span></label>
            <select
              id="task-status" name="status" value={values.status}
              onChange={e => update('status', e.target.value)}
              aria-invalid={Boolean(errors.status)}
            >
              {columns.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
            {errors.status ? <p className="field__error">{errors.status}</p> : null}
          </div>
          <div className="field">
            <label htmlFor="task-priority">Priority <span className="required">*</span></label>
            <select
              id="task-priority" name="priority" value={values.priority}
              onChange={e => update('priority', e.target.value)}
              aria-invalid={Boolean(errors.priority)}
            >
              {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="task-assignee">Assignee</label>
            <input
              id="task-assignee" name="assignee" value={values.assignee}
              onChange={e => update('assignee', e.target.value)}
              aria-invalid={Boolean(errors.assignee)}
            />
            {errors.assignee ? <p className="field__error">{errors.assignee}</p> : null}
          </div>
          <div className="field">
            <label htmlFor="task-due">Due date</label>
            <input
              id="task-due" name="dueDate" type="date" value={values.dueDate}
              onChange={e => update('dueDate', e.target.value)}
              aria-invalid={Boolean(errors.dueDate)}
            />
            {errors.dueDate ? <p className="field__error">{errors.dueDate}</p> : null}
          </div>
        </div>
        <div className="field">
          <label htmlFor="task-description">Description</label>
          <textarea id="task-description" rows={3} value={values.description} onChange={e => update('description', e.target.value)} />
        </div>
        <div className="form-actions">
          <button type="button" className="button button--ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button--primary">{task ? 'Save changes' : 'Create task'}</button>
        </div>
      </form>
    </Modal>
  );
}