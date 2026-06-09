import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email
    );

    if (!user) {
      setError(
        "No account found. Please create an account first."
      );
      return;
    }

    if (user.password !== password) {
      setError("Incorrect password.");
      return;
    }

    setError("");

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>ProjectFlow</h1>

        <p className="auth-subtitle">
          Manage projects effortlessly
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button onClick={handleLogin}>
          Sign In
        </button>

        <div className="auth-footer">
          <span>Don't have an account? </span>

          <Link to="/register">
            Create Account
          </Link>
        </div>

      </div>
    </div>
  );
}