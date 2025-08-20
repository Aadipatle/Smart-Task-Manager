const { tasks, users, PRIORITIES, STATUSES } = require('../data/store');
const { createsCycle, dependenciesDone, enforceBlocked } = require('../utils/helpers');
const { v4: uuid } = require('uuid');

function getTasks(req, res) {
  res.json(Object.values(tasks));
}

function createTask(req, res) {
  try {
    const { title, description = '', priority = 'Medium', status = 'todo', assigneeId = null, dependencies = [] } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ error: 'title required' });
    if (!PRIORITIES.includes(priority)) return res.status(400).json({ error: 'invalid priority' });
    if (!STATUSES.includes(status)) return res.status(400).json({ error: 'invalid status' });
    if (assigneeId && !users[assigneeId]) return res.status(400).json({ error: 'assignee not found' });
    for (const d of dependencies) if (!tasks[d]) return res.status(400).json({ error: `dependency ${d} not found` });

    const id = uuid();
    if (createsCycle(id, dependencies)) return res.status(400).json({ error: 'dependency cycle detected' });

    const now = Date.now();
    const task = { id, title: title.trim(), description, priority, status, assigneeId, dependencies, createdAt: now, updatedAt: now };
    enforceBlocked(task);
    tasks[id] = task;

    if (global.broadcastState) global.broadcastState();
    return res.status(201).json(task);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

function updateTask(req, res) {
  const id = req.params.id;
  const task = tasks[id];
  if (!task) return res.status(404).json({ error: 'task not found' });

  const { title, description, priority, status, assigneeId, dependencies } = req.body;

  if (title !== undefined) {
    if (!title.trim()) return res.status(400).json({ error: 'title required' });
    task.title = title.trim();
  }
  if (description !== undefined) task.description = description;
  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) return res.status(400).json({ error: 'invalid priority' });
    task.priority = priority;
  }
  if (assigneeId !== undefined) {
    if (assigneeId !== null && !users[assigneeId]) return res.status(400).json({ error: 'assignee not found' });
    task.assigneeId = assigneeId;
  }
  if (dependencies !== undefined) {
    for (const d of dependencies) if (!tasks[d]) return res.status(400).json({ error: `dependency ${d} not found` });
    if (createsCycle(id, dependencies)) return res.status(400).json({ error: 'dependency cycle detected' });
    task.dependencies = dependencies;
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) return res.status(400).json({ error: 'invalid status' });
    if (status === 'done' && !dependenciesDone(task)) {
      return res.status(400).json({ error: 'cannot mark done until dependencies are done' });
    }
    task.status = status;
  }

  task.updatedAt = Date.now();
  enforceBlocked(task);
  tasks[id] = task;

  if (global.broadcastState) global.broadcastState();
  return res.json(task);
}

function deleteTask(req, res) {
  const id = req.params.id;
  if (!tasks[id]) return res.status(404).json({ error: 'task not found' });

  const dependedBy = Object.values(tasks).filter(t => (t.dependencies || []).includes(id));
  if (dependedBy.length) return res.status(400).json({ error: 'cannot delete: other tasks depend on this' });

  delete tasks[id];
  if (global.broadcastState) global.broadcastState();
  return res.json({ ok: true });
}

module.exports = { getTasks, createTask, updateTask, deleteTask };
