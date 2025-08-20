import React from 'react';

/**
 * Simple filters: priority and show blocked only
 */
export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter">
      <select value={filter.priority} onChange={e => setFilter({ ...filter, priority: e.target.value })} className="input" style={{ width:140 }}>
        <option value="all">All priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select value={filter.status} onChange={e => setFilter({ ...filter, status: e.target.value })} className="input" style={{ width:160 }}>
        <option value="all">All statuses</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="blocked">Blocked</option>
        <option value="done">Done</option>
      </select>

      <label style={{ display:'flex', alignItems:'center', gap:8 }}>
        <input type="checkbox" checked={filter.blockedOnly} onChange={e => setFilter({ ...filter, blockedOnly: e.target.checked })} />
        <span className="small">Show blocked only</span>
      </label>
    </div>
  );
}
