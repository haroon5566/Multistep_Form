import React, { useState } from 'react';
import { IoIosCheckmark } from "react-icons/io";
import "../Assets/Styles/Style.css";
import { useNavigate, useLocation } from 'react-router-dom';

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { plan, billing } = location.state || {}; // billing from Plan page

  const [selectedAddOns, setSelectedAddOns] = useState([]); 

  const services = [
    { id: 1, name: "Online service", desc: "Access to multiplayer games", price: 1, yearlyPrice: 1 },
    { id: 2, name: "Larger Storage", desc: "Extra 1TB of cloud save", price: 2, yearlyPrice: 2 },
    { id: 3, name: "Customizable Profile", desc: "Custom theme on your profile", price: 2, yearlyPrice: 2 }
  ];

  const toggleAddOn = (service) => {
    if (selectedAddOns.find(a => a.id === service.id)) {
      setSelectedAddOns(selectedAddOns.filter(a => a.id !== service.id)); 
    } else {
      // push selected service with price according to current billing
      const price = billing === "monthly" ? service.price : service.yearlyPrice;
      setSelectedAddOns([...selectedAddOns, { ...service, selectedPrice: price }]);
    }
  }

  const handleNext = () => {
    navigate("/summary", { state: { plan, billing, selectedAddOns } });
  }

  return (
    <div className="add-section">
      <h1 style={{ color: "rgba(16, 58, 150, 0.952)", marginLeft: "20px" }}>Pick add-ons</h1>
      <p style={{ color: "grey", marginLeft: "20px" }}>Add-ons help enhance your gaming experience.</p>

      {services.map(service => {
        const isActive = selectedAddOns.find(a => a.id === service.id);
        return (
          <div
            key={service.id}
            className={`service ${isActive ? 'active' : ''}`}
            onClick={() => toggleAddOn(service)}
            style={{ cursor: "pointer" }}
          >
            <div className={`tick ${isActive ? 'tick-active' : ''}`}>
              {isActive && <IoIosCheckmark />}
            </div>
            <div className="text">
              <p style={{ color: "rgba(16, 58, 150, 0.952)", fontWeight: "bold" }}>{service.name}</p>
              <p style={{ color: "grey" }}>{service.desc}</p>
            </div>
            <p className='price' style={{ color: "blueviolet" }}>
              {billing === "monthly" ? `$${service.price}/mo` : `+$${service.yearlyPrice}/yr`}
            </p>
          </div>
        )
      })}

      <button className='back-btn2' onClick={() => navigate(-1)}>Go Back</button>
      <button className='next-step-btn3' onClick={handleNext}>Next Step</button>
    </div>
  )
}

export default Add;
