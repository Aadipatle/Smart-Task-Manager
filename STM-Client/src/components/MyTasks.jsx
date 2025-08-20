import React from 'react';
import TaskCard from './TaskCard';

/**
 * List tasks assigned to currentUser
 */
export default function MyTasks({ tasks, currentUser, users, onEdit, onDelete, onMark }) {
  const mine = tasks.filter(t => t.assigneeId === currentUser?.id);
  return (
    <div className="my-tasks">
      <h3>My Tasks ({mine.length})</h3>
      {mine.length === 0 && <div className="small">No tasks assigned to you</div>}
      {mine.map(t => <TaskCard key={t.id} task={t} users={users} onEdit={onEdit} onDelete={onDelete} onMark={onMark} />)}
    </div>
  );
}
