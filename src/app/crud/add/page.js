"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({ name, email }),
    });

    router.push("/crud"); // redirect
  };

  return (
    <main className="container">
      <div className="page-panel">
        <h1>Add User</h1>

        <form className="form-card" onSubmit={handleSubmit}>
          <input
            className="form-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />

          <input
            className="form-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          <div className="form-actions">
            <button className="btn" type="submit">
              Add
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
