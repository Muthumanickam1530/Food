import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

  const navigate = useNavigate();

  useEffect(() => {

    // remove authentication token
    localStorage.removeItem("token");

    // redirect to login page
    navigate("/login");

  }, [navigate]);

  return (
    <div style={{textAlign:"center", marginTop:"100px"}}>
      <h2>Logging out...</h2>
    </div>
  );
}

export default Logout;