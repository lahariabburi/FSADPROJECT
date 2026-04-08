import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>📊 Dashboard</h2>
        <ul>
          <li>Home</li>
          <li>Students</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </div>

      <div className="main">
        <h1>Welcome 👋</h1>

        <div className="cards">
          <div className="card">Total Students: 120</div>
          <div className="card">Reports Generated: 45</div>
          <div className="card">Active Faculty: 20</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;