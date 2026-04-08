import React, { useState } from "react";
import "../Auth.css";

function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Registered Successfully!");
    }, 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account 🚀</h2>
        <p>Sign up to get started</p>

        <div className="input-group">
          <span>👤</span>
          <input type="text" placeholder="Full Name" />
        </div>

        <div className="input-group">
          <span>📧</span>
          <input type="email" placeholder="Email" />
        </div>

        <div className="input-group">
          <span>🔒</span>
          <input type="password" placeholder="Password" />
        </div>

        <button onClick={handleRegister}>
          {loading ? <div className="spinner"></div> : "Register"}
        </button>
      </div>
    </div>
  );
}

export default Register;