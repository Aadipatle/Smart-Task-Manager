import axios from 'axios';
const BASE = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'; //my api url you can change this with your 

export const api = axios.create({ baseURL: BASE });

// Users
export const fetchUsers = () => api.get('/users').then(r => r.data);
export const createUser = (name) => api.post('/users', { name }).then(r => r.data);

// Tasks
export const fetchTasks = () => api.get('/tasks').then(r => r.data);
export const createTask = (payload) => api.post('/tasks', payload).then(r => r.data);
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload).then(r => r.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`).then(r => r.data);
