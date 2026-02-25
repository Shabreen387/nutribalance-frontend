import { useNavigate } from "react-router-dom";

export default function GoalsPreferences() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Goals & Preferences</h2>

        <h3>Dietary Restrictions</h3>
        {["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"].map((item) => (
          <div key={item}>
            <input type="checkbox" /> {item}
          </div>
        ))}

        <h3 style={{ marginTop: "20px" }}>Health Goals</h3>
        {["Fix deficiencies", "Improve energy", "Build habits"].map((goal) => (
          <div key={goal}>
            <input type="checkbox" /> {goal}
          </div>
        ))}

        <button className="btn" onClick={() => navigate("/user-dashboard")}>
          Finish Setup
        </button>
      </div>
    </div>
  );
}