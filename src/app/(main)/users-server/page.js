export default async function UsersServer() {
  // Helper function to add delay
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // SSR: 3-second delay happens BEFORE page renders (entire page waits)
  await delay(3000);

  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const renderTime = new Date().toLocaleTimeString();

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Users (SSR - Server Side)</h1>

      <div style={{ textAlign: "center", color: "#666", fontSize: "14px", marginBottom: "20px" }}>
        <p>Page rendered at: {renderTime}</p>
        <p style={{ fontWeight: "bold" }}>
          ⏱️ 3-second delay happens BEFORE page renders (notice entire page takes time to load)
        </p>
      </div>

      <table>
        <thead>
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
  );
}
