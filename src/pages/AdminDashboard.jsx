export default function AdminDashboard() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>Admin Dashboard</h2>

        <a href="/admin-food-db">
          <button className="btn">Manage Food Database</button>
        </a>
      </div>
    </div>
  );
}