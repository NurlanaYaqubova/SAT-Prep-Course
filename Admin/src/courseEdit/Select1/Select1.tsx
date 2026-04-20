import React from "react";
import "./Select1.scss";
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Select1: React.FC = () => {
  return (
    <div className="select1-container">
      {/* Sidebar */}
      <aside className="select1-sidebar">
        <div className="select1-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          MathPrep
        </div>
         <nav className="select1-nav">
                  <ul>
                    <li className="select1-nav-item">
                     <img src={questionLogo} alt="" />
                      <span>Questions</span>
                    </li>
                    <li className="select1-nav-item">
                      <img src={quizcreateLogo} alt="" />
                      <span>Quiz</span>
                    </li>
                    <li className="select1-nav-item">
                      <i className="fa-solid fa-graduation-cap"></i>
                      <span>All Student</span>
                    </li>
                    <li className="select1-nav-item active">
                      <img src={videocreateLogo} alt="" />
                      <span>Create Course</span>
                    </li>
                  </ul>
                </nav>
        <a href="" className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="select1-main-content">
        <h1>Edit Course Material</h1>
        <h3 className="step-title">Step 3: Video or Text Content</h3>

        {/* Tabs */}
        <div className="select1-tabs">
          <button className="tab active">
            <b>Choose Existing</b>
          </button>
          <button className="tab">
            <b>Module Contents</b>
          </button>
        </div>

        {/* Upload Section */}
        <div className="select1-upload-box">
          <p className="upload-title">Upload Content</p>
          <div className="select1-drop-area">
            <div className="select1-upload-row">
              <i className="fa-solid fa-arrow-up-from-bracket upload-icon"></i>
              <div className="select1-upload-text">
                <p>
                  <strong>
                    <u>Click to upload</u>
                  </strong>{" "}
                  or drag and drop
                </p>
                <small>(MP4 maximum 900x400)</small>
              </div>
            </div>
            <button className="select-btn">Select File</button>
          </div>
        </div>

        {/* Upload Button */}
        <div className="select1-btn-container">
          <button className="upload-btn">Upload Content</button>
        </div>
      </main>
    </div>
  );
};

export default Select1;
