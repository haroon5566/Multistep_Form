import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from './Components/Sidebar';
import Info from './Components/Info';
import Plan from './Components/Plan';
import Add from './Components/Add';
import Summary from './Components/Summary';
import ThankYou from './Components/ThanksYou';

export default function App() {
  return (
    <Router>
      <div
        style={{
          minHeight: "100vh",       
          display: "flex",
          justifyContent: "center", 
          alignItems: "center",     
          backgroundColor: "#f0f0f0" 
        }}
      >
        <div
          style={{
            backgroundColor: "white",
           minWidth: "70%",
            height: "86%",
            display: "flex",
            flexDirection: "row",
            borderRadius: "10px",
            overflow: "hidden"
          }}
        >
          <Sidebar />
          <Routes>
            <Route path="/" element={<Info />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/add" element={<Add />} />
            <Route path="/summary" element={<Summary />} />
            <Route path="/thankyou" element={<ThankYou/>} />

          </Routes>
        </div>
      </div>
    </Router>
  );
}
