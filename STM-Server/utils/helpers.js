const { tasks } = require('../data/store');

// Detect cycle in dependencies
function createsCycle(taskId, newDeps = []) {
  const adj = {};
  for (const id in tasks) adj[id] = new Set(tasks[id].dependencies || []);
  if (!adj[taskId]) adj[taskId] = new Set();
  for (const d of newDeps) adj[taskId].add(d);

  const visited = new Set();
  const onStack = new Set();

  function dfs(node) {
    if (onStack.has(node)) return true;
    if (visited.has(node)) return false;
    visited.add(node);
    onStack.add(node);
    for (const nei of (adj[node] || [])) {
      if (dfs(nei)) return true;
    }
    onStack.delete(node);
    return false;
  }

  return dfs(taskId);
}

// Check dependencies are complete
function dependenciesDone(task) {
  return (task.dependencies || []).every(id => tasks[id] && tasks[id].status === 'done');
}

// Enforce blocked logic
function enforceBlocked(task) {
  if (!dependenciesDone(task) && task.status !== 'todo') {
    task.status = 'blocked';
  }
  if (dependenciesDone(task) && task.status === 'blocked') {
    task.status = 'todo';
  }
}

module.exports = { createsCycle, dependenciesDone, enforceBlocked };
