import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h1>Sign Up</h1>
      <p>Join NutriBalance to start your journey</p>

      <div className="card">
        <input className="input" placeholder="Full Name" />
        <input className="input" placeholder="Email" />
        <input className="input" placeholder="Password" type="password" />
        <input className="input" placeholder="Confirm Password" type="password" />

        <button className="btn" onClick={() => navigate("/physical-info")}>
          Continue to Profile Setup
        </button>

        <p style={{ marginTop: "15px" }}>
          ← <a href="/">Back to Login</a>
        </p>
      </div>
    </div>
  );
}