import React from 'react';
// import { useNavigate } from "react-router-dom";
import "./Questionadd.scss"; 
import questionLogo from "./questionadd.png.gif";

// QuestionAdded Bileşeni
const Questionadd: React.FC = () => {
  return (
    <div className="questionadd-container">
      <img src={questionLogo} alt="Success Illustration icon" className="questionadd-illustration" />
      <h2 className="questionadd-title">Your question will be added</h2>
      <div className="questionadd-buttons">
        <button className="questionadd-btn questionadd-back" onClick={() => window.location.href = "/"}>Back to Dashboard</button>
        <button className="questionadd-btn questionadd-add" onClick={() => window.location.href = "Course"}>
          <i className="fa-solid fa-plus"></i> Add new question
        </button>
      </div>
    </div>
  );
};

export default Questionadd;
