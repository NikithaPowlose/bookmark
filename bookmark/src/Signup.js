import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const signup = () => {
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanConfirm = confirmPassword.trim();

    if (!cleanName || !cleanEmail || !cleanPassword || !cleanConfirm) {
      setError("All fields are required");
      return;
    }

    if (!/^[A-Za-z ]+$/.test(cleanName)) {
      setError("Name should contain only alphabets");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Invalid email address");
      return;
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(cleanPassword)) {
      setError(
        "Password must be 8+ chars with uppercase, lowercase & special character"
      );
      return;
    }

    if (cleanPassword !== cleanConfirm) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(u => u.email === cleanEmail);
    if (userExists) {
      setError("User already exists. Please login.");
      return;
    }

    users.push({
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword
    });

    localStorage.setItem("users", JSON.stringify(users));

    navigate("/login");
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Sign Up</h2>

        {error && <p className="error-text">{error}</p>}

        <label>Name</label>
        <input onChange={e => setName(e.target.value)} />

        <label>Email</label>
        <input onChange={e => setEmail(e.target.value)} />

        <label>Password</label>
        <input type="password" onChange={e => setPassword(e.target.value)} />

        <label>Confirm Password</label>
        <input type="password" onChange={e => setConfirmPassword(e.target.value)} />

        <button onClick={signup}>Create Account</button>

        <p>
          Already a user? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
