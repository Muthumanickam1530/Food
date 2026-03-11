import React from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

const Logout = () => {

  const navigate = useNavigate();

  const handleLogout = () => {

    // remove login data
    localStorage.removeItem("user");

    // redirect to login page
    navigate("/login");

  };

  return (
    <div className="logout-container">

      <div className="logout-card">
        <h2>You are logged in</h2>

        <button 
        className="logout-btn"
        onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
};

export default Logout;