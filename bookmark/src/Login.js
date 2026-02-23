import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const login = () => {
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(user));
    navigate("/add");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        <div className="auth-left">
          <h2>Welcome Back!</h2>
          <p>Login to manage and shorten your URLs easily.</p>
          <Link to="/signup">
            <button className="outline-btn">Sign Up</button>
          </Link>
        </div>

        <div className="auth-right">
          <h2>Login</h2>

          {error && <p className="error-text">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button className="primary-btn" onClick={login}>
            SIGN IN
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
