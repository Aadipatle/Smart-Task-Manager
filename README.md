/**
 * App overview:
 * - Uses Socket.IO to receive 'state:full' + granular events
 * - Frontend keeps local copies of users & tasks
 * - Mock login stored in local state 
 * - Filtering, create/edit/delete, mark done are wired to REST API
 */




STM-FrontEnd/ important files 
│──Node_modules         
│──public         
│──src          
│   └──components      # Here i created all required component of STM
│          └──FilterBar.jsx         
│          └──Login.jsx         
│          └──MyTasks.jsx         
│          └──TaskBoard.jsx         
│          └──TaskCard.jsx         
│          └──TaskForm.jsx         
│          └──UserList.jsx     
│   └──App.jsx
│   └──main.jsx
│   └──index.css      # All Css 
│   └──api.js         # Here i called all apis which i want in this project
│   └──socket.js      # socket connections
│   



STM-Backend/
│── index.js          # Entry point
│
├── config/
│   └── socket.js      # Socket.io setup & broadcasting
│
├── controllers/
│   ├── userController.js
│   └── taskController.js
│
├── routes/
│   ├── userRoutes.js
│   └── taskRoutes.js
│
├── utils/
│   └── helpers.js      # dependency cycle check, enforceBlocked
│
└── data/
    └── store.js        # in-memory store (users, tasks)