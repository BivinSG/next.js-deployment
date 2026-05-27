export default function Dashboard() {
  return (
    <div>
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>

      {/* CARD GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="card">
          <h2>Users</h2>
          <p>100 Users</p>
        </div>

        <div className="card">
          <h2>Products</h2>
          <p>50 Products</p>
        </div>

        <div className="card">
          <h2>Orders</h2>
          <p>25 Orders</p>
        </div>

        <div className="card">
          <h2>Revenue</h2>
          <p>$5000</p>
        </div>
      </div>
    </div>
  );
}
