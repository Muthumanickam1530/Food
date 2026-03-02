import React from "react"
 
import "../header/Sweets.css"
 
const SweetsPage = () => {
  return (
    <nav className="navbar">
      <ul className="menu">
        <li className="menu-item">
          SWEETS <span className="arrow">▼</span>

          <ul className="dropdown">
            <li>JAGGERY SWEETS</li>
            <li>SUGAR FREE SWEETS</li>
            <li>LADDUS</li>
            <li>KAJU KATLIS</li>
            <li>REGIONAL PEDAS</li>
            <li>BARFIS</li>
            <li>AGRA SPECIAL PETHAS</li>
            <li>WINTER SWEETS</li>
            <li>Christmas Special</li>
          </ul>
        </li>
      </ul>
    </nav>
  );
};

export default SweetsPage;
