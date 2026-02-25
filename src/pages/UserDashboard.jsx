export default function UserDashboard() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>User Dashboard</h2>

        <p>Welcome to your nutrition dashboard</p>

        <a href="/diet-log">
          <button className="btn">Log Meals</button>
        </a>
        <a href="/report">
          <button className="btn" style={{ marginTop: "10px" }}>
            View Nutrition Report
          </button>
        </a>
        <a href="/recommend">
          <button className="btn" style={{ marginTop: "10px" }}>
            Recommendations
          </button>
        </a>
      </div>
    </div>
  );
}