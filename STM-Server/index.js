const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server: IOServer } = require('socket.io');

const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');
const { initSocket } = require('./config/socket');

const app = express();
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: '*', methods: ['GET','POST','PUT','DELETE'] } });

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);

// Init socket
initSocket(io);

// Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`STM server running on http://localhost:${PORT}`));
