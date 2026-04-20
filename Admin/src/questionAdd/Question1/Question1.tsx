import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Question1.scss"; // CSS/SCSS stilini import edirik (əgər SCSS istifadə edirsənsə)
import mathprepLogo from "./mathprep.png"; // Şəkil importu
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";
const Question1: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("image");
  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "text") {
      window.location.href = "/Question2"; // route path tam olsun
    }
  };

  const handleNextClick = () => {
    window.location.href = "Question2";
  };
  const handleCancelClick = () => {
    navigate("/Course");
  };

  return (
  <div className="question1-container">
      {/* Sidebar */}
  <div className="question1-sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
       <nav className="nav">
          <ul>
            <li className="nav-item active">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="logout">
          <i className="fa-solid fa-right-from-bracket"></i> <b> Logout</b>
        </button>
      </div>

      {/* Main Content */}
  <div className="question1-main">
        <h2>Add New SAT Math Question</h2>

        {/* Tabs */}
        <div className="tabs">
          <div
            className={`tab ${activeTab === "image" ? "active" : ""}`}
            onClick={() => handleTabClick("image")}
          >
            Image
          </div>
          <div
            className={`tab ${activeTab === "text" ? "active" : ""}`}
            onClick={() => handleTabClick("text")}
          >
            Text
          </div>
        </div>

        {/* Upload Box */}
        <div className="upload-box">
          <i className="fa-solid fa-arrow-up-from-bracket upload-icon"></i> {/* FontAwesome icon */}
          <div className="upload-text">
            <b>
              <u>Click to upload</u> or drag and drop
            </b>
            <br />
            <small>(SVG, JPG, PNG, or gif maximum 900x400)</small>
          </div>
        </div>

        {/* Button Group */}
        <div className="button-group">
          <button className="cancel" onClick={handleCancelClick}>Cancel</button>
          <button className="next" onClick={handleNextClick}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Question1;
