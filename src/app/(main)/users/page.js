"use client";

import { useEffect, useState } from "react";
import Card from "../../../../Components/Card";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState(null);

  useEffect(() => {
    const startTime = Date.now();
    setRenderTime(`Page loaded at: ${new Date().toLocaleTimeString()}`);

    // Simulate 3-second delay (CSR: delay happens AFTER page renders)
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
      <h1 style={{ textAlign: "center" }}>Users List (CSR)</h1>
      
      <div style={{ textAlign: "center", color: "#666", fontSize: "14px", marginBottom: "20px" }}>
        <p>{renderTime}</p>
        <p style={{ fontWeight: "bold" }}>
          ⏱️ 3-second delay happens AFTER page renders (notice page loads instantly)
        </p>
      </div>

      {loading && (
        <div style={{ textAlign: "center", padding: "40px", fontSize: "18px", color: "#999" }}>
          ⏳ Loading users... (3 second delay in progress)
        </div>
      )}

      {!loading && (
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
