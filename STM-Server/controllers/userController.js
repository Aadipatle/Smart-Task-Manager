const { users } = require('../data/store');
const { v4: uuid } = require('uuid');

function getUsers(req, res) {
  res.json(Object.values(users));
}

function createUser(req, res) {
  const name = (req.body?.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name required' });

  const user = { id: uuid(), name };
  users[user.id] = user;
  if (global.broadcastState) global.broadcastState();

  return res.status(201).json(user);
}

module.exports = { getUsers, createUser };
