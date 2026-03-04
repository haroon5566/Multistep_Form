import React, { useState } from 'react';
import "../Assets/Styles/Style.css";
import arcade from "../Assets/imgs/arcade.svg";
import remote2 from "../Assets/imgs/remote2.svg";
import remote from "../Assets/imgs/remote.svg";
import { useNavigate } from 'react-router-dom';

const Plan = () => {
    const navigate = useNavigate();
    const [selectedPlan, setSelectedPlan] = useState(null); 
    const [billing, setBilling] = useState("monthly"); 

    const plans = [
        { id: 1, name: "Arcade", monthly: "$9/mo", yearly: "$90/yr", img: arcade },
        { id: 2, name: "Advanced", monthly: "$12/mo", yearly: "$120/yr", img: remote2 },
        { id: 3, name: "Pro", monthly: "$15/mo", yearly: "$150/yr", img: remote }
    ];

    const handleNext = () => {
        if (!selectedPlan) {
            alert("Please select a plan first!");
            return;
        }
        const plan = plans.find(p => p.id === selectedPlan);
        navigate("/add", { state: { plan, billing } }); 
    }

    return (
        <div className="Plan-section">
            <h1 style={{ marginLeft: "20px", color: "rgba(16, 58, 150, 0.952)" }}>Select your plan</h1>
            <p style={{ marginLeft: "20px", color: "grey" }}>You have the option of monthly or yearly billing.</p>

            <div className="icons">
                {plans.map(plan => (
                    <div
                        key={plan.id}
                        className={`icon ${selectedPlan === plan.id ? 'active' : ''}`}
                        onClick={() => setSelectedPlan(plan.id)}
                        style={{ cursor: "pointer" }}
                    >
                        <img src={plan.img} alt={plan.name} />
                        <p style={{ color: "rgba(16, 58, 150, 0.952)", fontWeight: "bold" }}>{plan.name}</p>
                        <p style={{ color: "grey" }}>{billing === "monthly" ? plan.monthly : plan.yearly}</p>
                    </div>
                ))}
            </div>

            {/* Toggle */}
            <div className='toggle' style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "20px", marginTop: "20px" }}>
                <p style={{ color: billing === "monthly" ? "#103a96" : "grey", fontWeight: "bold" }}>Monthly</p>
                
                <div 
                    className="toggle-switch" 
                    onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
                >
                    <div className={`switch ${billing}`}></div>
                </div>
                
                <p style={{ color: billing === "yearly" ? "#103a96" : "grey", fontWeight: "bold" }}>Yearly</p>
            </div>

            <div style={{ marginTop: "30px" }}>
                <button className='back-btn1' onClick={() => navigate(-1)}>Go Back</button>
                <button className='next-step-btn2' onClick={handleNext}>Next Step</button>
            </div>
        </div>
    )
}

export default Plan;
