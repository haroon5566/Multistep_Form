import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../Assets/Styles/Style.css";

const ThankYou = () => {
    const navigate = useNavigate();

    return (
        <div className="thankyou-section" style={{ textAlign: "center", padding: "50px" }}>
            <h1 style={{ color: "#103a96" }}>Thank you!</h1>
            <p style={{ color: "grey", marginTop: "20px" }}>
                Thanks for confirming your subscription! We hope you have <br /> fun
                using our platform. If you ever need support, please feel <br /> free
                to email us at support@loremgaming.com.
            </p>
            <button
                style={{ marginTop: "30px", padding: "10px 20px", background: "#103a96", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
                onClick={() => navigate("/")}
            >
                Go to Home
            </button>
        </div>
    );
}

export default ThankYou;
