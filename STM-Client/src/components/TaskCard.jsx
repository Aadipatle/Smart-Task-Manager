import React from 'react';

/**
 * Task card used in board and lists
 */
export default function TaskCard({ task, users, onEdit, onDelete, onMark }) {
  const assignee = users.find(u => u.id === task.assigneeId);
  return (
    <div className="card">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ fontWeight:700 }}>{task.title}</div>
        <div className="small">{task.priority}</div>
      </div>
      <div className="small" style={{ marginTop:6 }}>{task.description}</div>
      <div className="row" style={{ marginTop:8 }}>
        <div className="small">Assignee: {assignee ? assignee.name : 'Unassigned'}</div>
        <div style={{ marginLeft:'auto' }} className="small">Deps: {(task.dependencies||[]).length}</div>
      </div>
      <div style={{ display:'flex', gap:8, marginTop:8 }}>
        <button className="button" onClick={() => onEdit(task)}>Edit</button>
        <button className="button" onClick={() => onDelete(task.id)}>Delete</button>
        <button className="button primary" onClick={() => onMark(task)} disabled={task.status==='done' || !task.canMarkDone}>
          {task.status==='done' ? 'Done' : 'Mark Done'}
        </button>
      </div>
      <div className="small-muted" style={{ marginTop:8 }}>
        Status: {task.status}{task.status==='blocked' ? ' (blocked)' : ''}
      </div>
    </div>
  );
}
