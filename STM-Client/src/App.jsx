import React, { useEffect, useMemo, useState } from "react";
import { socket } from "./socket";
// all apis which come from api.js file for batter understanding
import {
  fetchUsers,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api";
import Login from "./components/Login";
import UsersList from "./components/UserList";
import TaskBoard from "./components/TaskBoard";
import TaskForm from "./components/TaskForm";
import MyTasks from "./components/MyTasks";
import FilterBar from "./components/FilterBar";

 function App() {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [ready, setReady] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const [filter, setFilter] = useState({
    priority: "all",
    status: "all",
    blockedOnly: false,
  });

  // Socket events
  useEffect(() => {
    function onFull(payload) {
      setUsers(payload.users || []);
      const augmented = (payload.tasks || []).map((t) => ({
        ...t,
        canMarkDone:
          t.status !== "done" && (t.dependencies || []).length === 0
            ? true
            : undefined,
      }));
      setTasks(augmentTasks(augmented));
      setReady(true);
    }

    // for handling task (create , update,delete)
    function onCreated(task) {
      setTasks((prev) => augmentTasks([...prev, task]));
    }


    function onUpdated(task) {
      setTasks((prev) =>
        augmentTasks(prev.map((t) => (t.id === task.id ? task : t)))
      );
    }
    function onDeleted({ id }) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
    function onUserCreated(u) {
      setUsers((prev) => [...prev, u]);
    }

    socket.on("state:full", onFull);
    socket.on("task:created", onCreated);
    socket.on("task:updated", onUpdated);
    socket.on("task:deleted", onDeleted);
    socket.on("user:created", onUserCreated);

    // if socket not yet load fallback
    fetchUsers()
      .then(setUsers)
      .catch(() => {});
    fetchTasks()
      .then((ts) => setTasks(augmentTasks(ts)))
      .catch(() => {});

    return () => {
      socket.off("state:full", onFull);
      socket.off("task:created", onCreated);
      socket.off("task:updated", onUpdated);
      socket.off("task:deleted", onDeleted);
      socket.off("user:created", onUserCreated);
    };
  }, []);

  function augmentTasks(list) {
    // create map
    const map = new Map(list.map((t) => [t.id, t]));
    return list.map((t) => {
      const deps = t.dependencies || [];
      // can mark done if all deps exist and are done
      const canMark = deps.every(
        (did) => map.get(did) && map.get(did).status === "done"
      );
      return { ...t, canMarkDone: canMark };
    });
  }

  // Filtering
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter.priority !== "all" && t.priority !== filter.priority)
        return false;
      if (filter.status !== "all" && t.status !== filter.status) return false;
      if (filter.blockedOnly && t.status !== "blocked") return false;
      return true;
    });
  }, [tasks, filter]);

  // Create / Edit flow
  function openNew() {
    setEditing(null);
    setShowForm(true);
  }
  function openEdit(task) {
    setEditing(task);
    setShowForm(true);
  }

  async function onSaved(saved) {
    // server will broadcast via socket; just close form
    setShowForm(false);
    setEditing(null);
  }

  async function onDelete(id) {
    if (!confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }

  async function onMarkDone(task) {
    if (!task.canMarkDone) {
      alert("All dependencies must be done first.");
      return;
    }
    try {
      await updateTask(task.id, { status: "done" });
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }

  function onLogin(user) {
    setCurrentUser(user);
  }

  function switchUser(user) {
    setCurrentUser(user);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Smart Task Manager</h1>
        <div className="controls">
          <button className="button" onClick={openNew}>
            + New Task
          </button>
          <div style={{ width: 12 }} />
          {currentUser ? (
            <div className="small">
              Logged in as <strong>{currentUser.name}</strong>
            </div>
          ) : (
            <div className="small">Not logged in</div>
          )}
        </div>
      </header>

      <div className="container">
        <div className="left">
          <div style={{ marginBottom: 12 }}>
            <FilterBar filter={filter} setFilter={setFilter} />
          </div>

          {!ready && <div className="small">Connecting...</div>}

          <TaskBoard
            tasks={filteredTasks}
            users={users}
            onEdit={(t) => {
              openEdit(t);
            }}
            onDelete={onDelete}
            onMark={onMarkDone}
          />
        </div>

        <aside className="rightColumn">
          {!currentUser && <Login onLogin={onLogin} />}

          <UsersList
            users={users}
            currentUser={currentUser}
            onSwitch={switchUser}
          />

          <MyTasks
            tasks={tasks}
            currentUser={currentUser}
            users={users}
            onEdit={openEdit}
            onDelete={onDelete}
            onMark={onMarkDone}
          />

          <div className="form">
            <h3>Quick Actions</h3>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="button"
                onClick={() => {
                  // simple demo: mark all blocked tasks done if possible
                  const blocked = tasks.filter(
                    (t) => t.status === "blocked" && t.canMarkDone
                  );
                  blocked.forEach((t) =>
                    updateTask(t.id, { status: "done" }).catch(() => {})
                  );
                }}
              >
                Try resolve blocked
              </button>
              <button
                className="button"
                onClick={() => {
                  fetchTasks().then((ts) => setTasks(augmentTasks(ts)));
                }}
              >
                Refresh
              </button>
            </div>
          </div>

          <div className="form">
            <small className="small-muted">
              Tip: Create tasks, set dependencies. Tasks auto-turn to blocked if
              dependencies not done. Try opening this app in two windows to see
              realtime sync.
            </small>
          </div>
        </aside>
      </div>

      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.45)",
          }}
        >
          <div style={{ width: "min(900px, 96vw)" }}>
            <TaskForm
              users={users}
              tasks={tasks}
              initial={editing}
              onSaved={onSaved}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          </div>
        </div>
      )}

      <footer className="footer">
        Smart Task Manager — In-memory demo • Built with React + Express +
        Socket.IO <br /> @copyright by Aditya
      </footer>
    </div>
  );
}

export default App