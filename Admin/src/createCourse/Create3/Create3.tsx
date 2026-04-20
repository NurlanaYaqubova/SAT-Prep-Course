import React from "react";
import "./Create3.scss"; // CSS/SCSS dosyanızı buraya bağlayın
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Create3: React.FC = () => {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep" />
          MathPrep
        </div>
            <nav className="nav">
          <ul>
            <li className="nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      <main className="main-content">
        <h1>Create Course</h1>

        <div className="stepper">
          <div className="step completed">
            <div className="circle"></div>
            <div className="line"></div>
            <span>General Course details</span>
          </div>
          <div className="step active">
            <div className="circle"></div>
            <div className="line"></div>
            <span>Modules</span>
          </div>
          <div className="step">
            <div className="circle"></div>
            <div className="line"></div>
            <span>Related topics</span>
          </div>
        </div>

        <div className="module-header">
          <h3>Module List</h3>
          <button className="create-module">
            <i className="fa-solid fa-plus"></i> Create module
          </button>
        </div>

        <div className="footer-buttons">
          <button className="cancel">Cancel</button>
          <button className="next">Next</button>
        </div>
      </main>
    </div>
  );
};

export default Create3;
