import React, { useState } from "react";

export default function AuthForm() {
  const [users, setUsers] = useState([]);
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setUsers([...users, { username, password }]);
    setU(""); setP("");
  };

  return (
    <div>
      <form onSubmit={submit}>
        <input placeholder="Username" value={username} onChange={e => setU(e.target.value)} />
        <input placeholder="Password" value={password} onChange={e => setP(e.target.value)} />
        <button className="btn">Add User</button>
      </form>

      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.username} — {u.password} 
            <button className="btn" onClick={() => setUsers(users.filter((_, j) => j !== i))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
