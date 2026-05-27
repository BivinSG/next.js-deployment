"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/users");

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      setUsers(data);
    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure?");

    if (!confirmDelete) return;

    try {
      await fetch("/api/users", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      fetchUsers();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  return (
    <main className="container">
      <div className="page-panel">
        <h1>Users List</h1>

        <div className="form-actions" style={{ justifyContent: "flex-start", marginBottom: 20 }}>
          <Link className="btn secondary" href="/crud/add">
            ➕ Add User
          </Link>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="user-list">
            {users.map((user) => (
              <div key={user._id} className="user-card">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <div className="user-actions">
                  <Link className="btn warning" href={`/crud/edit/${user._id}`}>
                    Edit
                  </Link>
                  <button className="btn danger" onClick={() => handleDelete(user._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
