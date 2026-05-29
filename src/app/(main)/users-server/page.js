import { Suspense } from "react";

async function UsersServerContent() {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // SSR: 3-second delay happens BEFORE page renders (entire page waits)
  await delay(3000);

  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const renderTime = new Date().toLocaleTimeString();

  return (
    <>
      <div className="text-center text-secondary small mb-4">
        <p>Page rendered at: {renderTime}</p>
        <p className="fw-bold">
          ⏱️ 3-second delay happens BEFORE page renders (notice entire page takes time to load)
        </p>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function UsersServer() {
  return (
    <div className="container">
      <h1 className="text-center">Users (SSR - Server Side)</h1>

      <Suspense
        fallback={
          <div className="d-flex flex-column justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary" role="status" aria-hidden="true">
              <span className="visually-hidden">Loading...</span>
            </div>

            <div className="mt-3 text-muted">Loading users...</div>
          </div>
        }
      >
        <UsersServerContent />
      </Suspense>
    </div>
  );
}
