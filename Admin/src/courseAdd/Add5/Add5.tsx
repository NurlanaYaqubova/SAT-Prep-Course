import React from "react";
import "./Add5.scss"; 
import mathprepLogo from "./mathprep.png";
import moduleLogo from "./module.png";
import vectorLogo from "./vector.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Add5: React.FC = () => {
  return (
    <div className="add5-page">
      {/* Sidebar */}
      <aside className="add5-sidebar">
        <div className="add5-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          MathPrep
        </div>
        <nav className="add5-nav">
          <ul>
            <li className="add5-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="add5-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="add5-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="add5-nav-item add5-nav-item--active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="add5-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="add5-main">
        <h1>Add to Existing Course</h1>
        <h2 className="add5-step">Step 3: Video or Text Content</h2>

        {/* Tabs */}
        <div className="add5-tabs">
          <button className="add5-tab">
            <b>Choose Existing</b>
          </button>
          <button className="add5-tab add5-tab--active">
            <b>Module Contents</b>
          </button>
        </div>

        {/* Material Items */}
        <div className="add5-material-list">
          {/* First (Expanded) */}
          <div className="add5-material-item add5-material-item--expanded">
            <div className="add5-material-header">
              <div className="add5-left">
                <img src={vectorLogo} alt="" /> Quadratic Formula Guide
              </div>
              <div className="add5-right">
                <img src={moduleLogo} alt="" />
              </div>
            </div>
          </div>

          {/* Collapsed Items */}
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="add5-material-item" key={index}>
              <div className="add5-material-header">
                <div className="add5-left">
                  <img src={vectorLogo} alt="" /> Quadratic Formula Guide
                </div>
                <div className="add5-right">
                  <img src={moduleLogo} alt="" />
                </div>
              </div>
            </div>
          ))}

          <button className="add5-show-more">Show more</button>
        </div>
      </main>
    </div>
  );
};

export default Add5;