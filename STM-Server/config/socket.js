const { users, tasks } = require('../data/store');

function initSocket(io) {
  io.on('connection', (socket) => {
    socket.emit('state:full', { users: Object.values(users), tasks: Object.values(tasks) });
  });

  global.broadcastState = function () {
    io.emit('state:full', { users: Object.values(users), tasks: Object.values(tasks) });
  };
}

module.exports = { initSocket };
