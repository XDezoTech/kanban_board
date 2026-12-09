export default function FilterMenu({ filters, onChange, assignees, onClear, activeCount }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="filter-menu" role="group" aria-label="Filter tasks">
      <div className="field-inline">
        <label htmlFor="filter-priority">Priority</label>
        <select id="filter-priority" value={filters.priority} onChange={e => update('priority', e.target.value)}>
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div className="field-inline">
        <label htmlFor="filter-assignee">Assignee</label>
        <select id="filter-assignee" value={filters.assignee} onChange={e => update('assignee', e.target.value)}>
          <option value="all">All assignees</option>
          {assignees.map(a => <option key={a} value={a}>{a}</option>)}
          <option value="unassigned">Unassigned</option>
        </select>
      </div>
      <div className="field-inline">
        <label htmlFor="filter-due">Due date</label>
        <select id="filter-due" value={filters.due} onChange={e => update('due', e.target.value)}>
          <option value="all">Any due date</option>
          <option value="overdue">Overdue</option>
          <option value="today">Due today</option>
          <option value="week">Next 7 days</option>
          <option value="none">No due date</option>
        </select>
      </div>
      {activeCount > 0 ? (
        <button type="button" className="button button--ghost button--small" onClick={onClear}>
          Clear filters ({activeCount})
        </button>
      ) : null}
    </div>
  );
}