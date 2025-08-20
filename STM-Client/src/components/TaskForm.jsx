import React, { useEffect, useState } from 'react';
import { createTask, updateTask } from '../api';

/**
 * TaskForm used for create & edit
 * Props:
 * - users: array of users
 * - tasks: array of tasks (to pick dependencies)
 * - initial: task object when editing (or null)
 * - onSaved: callback(task)
 * - onCancel: callback()
 */
export default function TaskForm({ users, tasks, initial, onSaved, onCancel }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [priority, setPriority] = useState(initial?.priority || 'Medium');
  const [status, setStatus] = useState(initial?.status || 'todo');
  const [assigneeId, setAssigneeId] = useState(initial?.assigneeId || '');
  const [dependencies, setDependencies] = useState(initial?.dependencies || []);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(initial?.title || '');
    setDescription(initial?.description || '');
    setPriority(initial?.priority || 'Medium');
    setStatus(initial?.status || 'todo');
    setAssigneeId(initial?.assigneeId || '');
    setDependencies(initial?.dependencies || []);
  }, [initial]);

  function toggleDep(id) {
    setDependencies(prev => prev.includes(id) ? prev.filter(x => x!==id) : [...prev, id]);
  }

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title required');
    setSaving(true);
    try {
      const payload = { title: title.trim(), description, priority, status, assigneeId: assigneeId || null, dependencies };
      let saved;
      if (initial) saved = await updateTask(initial.id, payload);
      else saved = await createTask(payload);
      onSaved?.(saved);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>{initial ? 'Edit Task' : 'New Task'}</h3>

      <label>Title
        <input className="input" value={title} onChange={e => setTitle(e.target.value)} />
      </label>

      <label>Description
        <textarea className="input" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
      </label>

      <div className="form-row">
        <label style={{ flex:1 }}>
          Priority
          <select className="input" value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>

        <label style={{ flex:1 }}>
          Status
          <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="blocked">Blocked</option>
            <option value="done">Done</option>
          </select>
        </label>
      </div>

      <label>Assignee
        <select className="input" value={assigneeId || ''} onChange={e => setAssigneeId(e.target.value)}>
          <option value="">Unassigned</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
      </label>

      <div>
        <div style={{ fontSize:13, marginBottom:6 }}>Dependencies</div>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          {tasks.filter(t => !initial || t.id !== initial.id).map(t => (
            <label key={t.id} style={{ cursor:'pointer', background:'#0b1221', padding:'6px 8px', borderRadius:8, border: dependencies.includes(t.id) ? '1px solid #2563eb' : '1px solid rgba(255,255,255,0.03)' }}>
              <input type="checkbox" checked={dependencies.includes(t.id)} onChange={() => toggleDep(t.id)} style={{ marginRight:6 }} />
              {t.title}
            </label>
          ))}
        </div>
      </div>

      <div style={{ display:'flex', gap:8, marginTop:12 }}>
        <button className="button primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
        <button className="button" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
