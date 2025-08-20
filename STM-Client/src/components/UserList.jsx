import React from 'react';

/**
 * Simple users display
 */
export default function UsersList({ users, currentUser, onSwitch }) {
  return (
    <div className="form">
      <h3>Users</h3>
      <div className="users-list">
        {users.map(u => (
          <div key={u.id} className="user-pill" style={{ borderColor: u.id === currentUser?.id ? '#2563eb' : undefined }}>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <div style={{ fontWeight:600 }}>{u.name}</div>
              <button className="button" onClick={() => onSwitch(u)} style={{ padding:'4px 8px' }}>{u.id === currentUser?.id ? 'You' : 'Switch'}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
