import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h1>NutriBalance</h1>
      <p>Balance Your Diet, Balance Your Life</p>

      <div className="card">
        <h2>Welcome Back</h2>

        <input className="input" placeholder="Email / Username" />
        <input className="input" placeholder="Password" type="password" />

        <button className="btn" onClick={() => navigate("/user-dashboard")}>
          Login
        </button>

        <p style={{ marginTop: "15px" }}>
          New user?{" "}
          <a href="/signup" style={{ color: "#1abc9c" }}>
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
}