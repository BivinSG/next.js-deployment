export default function Dashboard() {
  return (
    <div>
      <h1 style={{ marginBottom: "100px" }}>Dashboard</h1>

      <div className="card">
        <h1>Users</h1>
        <p>1000 Users</p>
      </div>
      <div className="card">
        <h1>Sales</h1>
        <p>$5000</p>
      </div>
      <div className="card">
        <h1>Orders</h1>
        <p>250 Orders</p>
      </div>
    </div>
  );
}
