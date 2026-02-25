import { useNavigate } from "react-router-dom";

export default function ActivityLevel() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Activity Level</h2>

        {["Sedentary", "Lightly Active", "Moderately Active", "Very Active"].map(
          (level) => (
            <div key={level} style={{ marginBottom: "10px" }}>
              <input type="radio" /> {level}
            </div>
          )
        )}

        <button className="btn" onClick={() => navigate("/goals")}>
          Next
        </button>
      </div>
    </div>
  );
}
