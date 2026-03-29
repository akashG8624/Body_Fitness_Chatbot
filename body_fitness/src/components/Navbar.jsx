import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#4CAF50", color: "white", display: "flex", justifyContent: "space-between" }}>
      <div>Health Assist</div>
      <div>
        <Link to="/profile" style={{ color: "white", marginRight: "20px" }}>Profile</Link>
        <button onClick={handleLogout} style={{ padding: "5px 10px", cursor: "pointer" }}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;