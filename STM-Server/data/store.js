const { v4: uuid } = require('uuid');

// In-memory store
const users = {};
const tasks = {};

// Allowed values
const PRIORITIES = ['Low','Medium','High'];
const STATUSES = ['todo','in-progress','blocked','done'];

// Seed demo data
(function seed() {
  const u1 = { id: uuid(), name: 'Aditya' };
  const u2 = { id: uuid(), name: 'Priya' };
  users[u1.id] = u1;
  users[u2.id] = u2;

  const t1 = { id: uuid(), title: 'Initialize repo', description: 'Create project repo and README', priority: 'High', status: 'done', assigneeId: u1.id, dependencies: [], createdAt: Date.now(), updatedAt: Date.now() };
  const t2 = { id: uuid(), title: 'Design data model', description: 'Decide task & user shape', priority: 'High', status: 'in-progress', assigneeId: u2.id, dependencies: [], createdAt: Date.now(), updatedAt: Date.now() };

  tasks[t1.id] = t1;
  tasks[t2.id] = t2;
})();

module.exports = { users, tasks, PRIORITIES, STATUSES };
