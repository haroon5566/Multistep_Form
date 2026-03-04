import React from 'react';
import "../Assets/Styles/Style.css";
import { useNavigate, useLocation } from 'react-router-dom';

const Summary = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { plan, billing, selectedAddOns } = location.state || {};

  if (!plan) return <p>No plan selected!</p>; 

  // Plan price as number
  const planPrice = parseInt(
    billing === "monthly" 
      ? plan.monthly.replace('$','').replace('/mo','') 
      : plan.yearly.replace('$','').replace('/yr','')
  );

  // Add-ons total
  const addonsTotal = selectedAddOns
    ? selectedAddOns.reduce((sum, add) => sum + (billing === "monthly" ? add.price : add.yearlyPrice), 0)
    : 0;

  const total = planPrice + addonsTotal;

  return (
    <div className="finishing-section">
      <h1 style={{fontWeight:"bold",color:"rgba(16, 58, 150, 0.952)"}}>Finishing up</h1>
      <p style={{color:"grey"}}>Double-check everything looks OK before confirming.</p>

      <div className="details">
        {/* Selected Plan */}
        <div className="finishing">
          <div className="finishing-text">
            <p style={{color:"rgba(16, 58, 150, 0.952)", fontWeight:"bold"}}>
              {plan.name} ({billing.charAt(0).toUpperCase() + billing.slice(1)})
            </p>
            <p className='change' style={{color:"blueviolet", cursor:"pointer"}} onClick={() => navigate(-2)}>Change</p>
          </div>
          <p style={{color:"rgba(16, 58, 150, 0.952)", fontWeight:"bold"}}>
            {billing === "monthly" ? plan.monthly : plan.yearly}
          </p>
        </div>

        <hr color="lightgrey"/>

        {/* Selected Add-ons */}
        {selectedAddOns && selectedAddOns.length > 0 && selectedAddOns.map(add => (
          <div className="finishing" key={add.id}>
            <p style={{color:"grey"}}>{add.name}</p>
            <p style={{color:"rgba(16, 58, 150, 0.952)"}}>
              {billing === "monthly" ? `+$${add.price}/mo` : `+$${add.yearlyPrice}/yr`}
            </p>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="total">
        <p style={{color:"grey"}}>Total ({billing === "monthly" ? "per month" : "per year"})</p>
        <p style={{color:"rgba(16, 58, 150, 0.952)", fontWeight:"bold", fontSize:"20px"}}>
          +${total}/{billing === "monthly" ? "mo" : "yr"}
        </p>
      </div>

      <button className='back-btn3' onClick={() => navigate(-1)}>Go Back</button>
      <button 
        className='confirm-btn' 
        style={{fontFamily:"Ubuntu", fontSize:"15px"}} 
        onClick={() => navigate("/thankyou")}
      >
        Confirm
      </button>
    </div>
  )
}

export default Summary;
