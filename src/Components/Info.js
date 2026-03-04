import React, { useState } from 'react'
import "../Assets/Styles/Style.css"
import { useNavigate } from 'react-router-dom'

const Info = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (name === "" || email === "" || phone === "") {
      setError("Please fill all fields");
      return;
    }
    setError("");
    navigate("/plan");
  };

  return (
    <>
      <div className="personal-info">
        <h1 style={{ color: "rgba(16, 58, 150, 0.952)" }}>
          Personal info
        </h1>

        <p style={{ color: "gray" }}>
          Please provide your name, email address, and phone number.
        </p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="bar">
          <p>Name</p>
          <div className="bars">
            <input
              type="text"
              placeholder="e.g. Stephen King"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="bar">
          <p>Email Address</p>
          <div className="bars">
            <input
              type="email"
              placeholder="e.g. stephenking@lorem.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="bar">
          <p>Phone Number</p>
          <div className="bars">
            <input
              type="text"
              placeholder="e.g. +1 234 567 890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <button className="next-step-btn1" onClick={handleNext}>
          Next Step
        </button>
      </div>
    </>
  )
}

export default Info;
