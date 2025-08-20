import React from 'react';
import TaskCard from './TaskCard';

/**
 * Kanban-like board: columns for todo, in-progress, blocked, done
 */
const COLUMNS = [
  { key: 'todo', title: 'To Do' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'blocked', title: 'Blocked' },
  { key: 'done', title: 'Done' },
];

export default function TaskBoard({ tasks, users, onEdit, onDelete, onMark }) {
  return (
    <div className="board">
      {COLUMNS.map(col => (
        <div key={col.key} className="column">
          <h3>{col.title}</h3>
          {tasks.filter(t => t.status === col.key).map(t => (
            <TaskCard key={t.id} task={t} users={users} onEdit={onEdit} onDelete={onDelete} onMark={onMark} />
          ))}
        </div>
      ))}
    </div>
  );
}
