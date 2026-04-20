import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Action3.scss";
import actionGif from "./action.gif";

const Action3: React.FC = () => {
  const [count, setCount] = useState(15);
  const navigate = useNavigate();

  const handleBackToDashboard = () => {
    navigate("/");
  };

  useEffect(() => {
    if (count === 0) return;
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <div className="success-container">
      <p className="upload-text">
        <span className="bold">5698</span> Questions uploaded to <br />“
        <span className="subject">Mathematics</span>” successfully
      </p>

      <img src={actionGif} alt="Owl" className="owl-image" />

      <button
        type="button"
        className="dashboard-btn"
        onClick={handleBackToDashboard}
      >
        Back to Dashboard
      </button>

      <p className="countdown-text">
        This tab will automatically close in{" "}
        <span className="countdown">{count}</span> Seconds
      </p>
    </div>
  );
};

export default Action3;
