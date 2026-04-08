import React, { useState } from "react";
import "../Auth.css";

function Login({ setLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    console.log("Sending:", email, password);
    setLoading(true);

    fetch("http://localhost:8081/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email.trim(),
        password: password.trim()
      })
    })
      .then(res => {
        console.log("Status:", res.status);
        return res.text();
      })
      .then(data => {
        console.log("Response:", data);
        setLoading(false);

        if (data === "Login Success") {
          alert("Login Success");
          setLoggedIn(true);
        } else {
          alert("Invalid Credentials");
        }
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        alert("Unable to connect to server");
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back 👋</h2>
        <p>Login to continue</p>

        <div className="input-group">
          <span>📧</span>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <span>🔒</span>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="forgot">Forgot Password?</div>

        <button onClick={handleLogin} disabled={loading}>
          {loading ? <div className="spinner"></div> : "Login"}
        </button>
      </div>
    </div>
  );
}

export default Login;