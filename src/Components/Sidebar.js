import React from 'react';
import "../Assets/Styles/Style.css";
import sidebar from "../Assets/imgs/bg-sidebar-desktop.svg";
import { useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-img">
        <img src={sidebar} alt="" />

        <div className="sidebar-text">

          <div className="main-text">
            <p className={`number ${location.pathname === "/" ? "active" : ""}`}>1</p>
            <div className="text">
              <p>STEP 1</p>
              <p style={{ fontSize:"15px", fontWeight:"bold" }}>YOUR INFO</p>
            </div>
          </div>

          <div className="main-text">
            <p className={`number ${location.pathname === "/plan" ? "active" : ""}`}>2</p>
            <div className="text">
              <p>STEP 2</p>
              <p style={{ fontSize:"15px", fontWeight:"bold" }}>SELECT PLAN</p>
            </div>
          </div>

          <div className="main-text">
            <p className={`number ${location.pathname === "/add" ? "active" : ""}`}>3</p>
            <div className="text">
              <p>STEP 3</p>
              <p style={{ fontSize:"15px", fontWeight:"bold"}}>ADD-ONS</p>
            </div>
          </div>

          <div className="main-text">
            <p className={`number ${location.pathname === "/summary" ? "active" : ""}`}>4</p>
            <div className="text">
              <p>STEP 4</p>
              <p style={{ fontWeight: "bold" }}>SUMMARY</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Sidebar;
