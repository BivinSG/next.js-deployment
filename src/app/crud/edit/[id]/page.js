"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditUser() {
  const { id } = useParams();

  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // FETCH SINGLE USER
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        const user = data.find((u) => u._id == id);

        if (user) {
          setName(user.name);
          setEmail(user.email);
        }
      });
  }, [id]);

  // UPDATE USER
  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        id,
        name,
        email,
      }),
    });

    router.push("/crud"); // redirect
  };

  return (
    <main className="container">
      <div className="page-panel">
        <h1>Edit User</h1>

        <form className="form-card" onSubmit={handleUpdate}>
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
            <button className="btn primary" type="submit">
              Update
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
