import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      <h1>Student Analysis System</h1>
      {!loggedIn ? (
        <>
          <Register />
          <Login setLoggedIn={setLoggedIn} />
        </>
      ) : (
        <Dashboard setLoggedIn={setLoggedIn} />
      )}
    </div>
  );
}

export default App;
