"use client";

import { useEffect, useState } from "react";
import Card from "../../../../Components/Card";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState(null);

  useEffect(() => {
    setRenderTime(`Page loaded at: ${new Date().toLocaleTimeString()}`);

    // Simulate 3-second delay
    const delayTimer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setUsers(data);
          setLoading(false);
        });
    }, 3000);

    return () => clearTimeout(delayTimer);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 className="text-center">Users List (CSR)</h1>

      <div className="text-center text-secondary small mb-4">
        <p>{renderTime}</p>

        <p className="fw-bold">
          ⏱️ 3-second delay happens AFTER page renders (notice page loads
          instantly)
        </p>
      </div>

      {loading ? (
        <div className="d-flex flex-column justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary" role="status" aria-hidden="true">
            <span className="visually-hidden">Loading...</span>
          </div>

          <div className="mt-3 text-muted">
            ⏳ Loading users... (3 second delay in progress)
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "5px",
            justifyContent: "center",
          }}
        >
          {users.map((user) => (
            <Card key={user.id} title={user.name} desc={user.email} />
          ))}
        </div>
      )}
    </div>
  );
}
