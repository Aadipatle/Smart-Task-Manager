import React, { useEffect, useState } from 'react';
import { fetchUsers, createUser } from '../api';

/**
 * Login component (mock auth)
 * - Select existing user or create a new one
 * - On login, parent receives user object
 */
export default function Login({ onLogin }) {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [selected, setSelected] = useState('');

  useEffect(() => {
    fetchUsers().then(setUsers).catch(() => setUsers([]));
  }, []);

  async function handleCreate() {
    if (!name.trim()) return alert('Enter name');
    try {
      const u = await createUser(name.trim());
      setUsers(prev => [...prev, u]);
      setName('');
      setSelected(u.id);
      onLogin(u);
    } catch (e) {
      alert(e.response?.data?.error || e.message);
    }
  }

  function handleLogin() {
    const u = users.find(x => x.id === selected);
    if (!u) return alert('Select user');
    onLogin(u);
  }

  return (
    <div className="form">
      <h3>Login (Mock)</h3>
      <div>
        <select value={selected} onChange={(e) => setSelected(e.target.value)} className="input">
          <option value="">Select user</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button className="button" onClick={handleLogin}>Login</button>
        </div>
      </div>

      <hr style={{ margin: '12px 0', borderColor: 'rgba(255,255,255,0.03)' }} />

      <div>
        <input placeholder="New user name" value={name} onChange={e => setName(e.target.value)} className="input" />
        <div style={{ display:'flex', gap:8, marginTop:8 }}>
          <button className="button primary" onClick={handleCreate}>Create & Login</button>
        </div>
      </div>
    </div>
  );
}
