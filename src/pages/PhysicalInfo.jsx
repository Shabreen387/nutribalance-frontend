import { useNavigate } from "react-router-dom";

export default function PhysicalInfo() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Physical Information</h2>

        <input className="input" placeholder="Weight (kg)" />
        <input className="input" placeholder="Height (cm)" />

        <button className="btn" onClick={() => navigate("/activity-level")}>
          Next
        </button>
      </div>
    </div>
  );
}