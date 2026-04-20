import React, { useState } from 'react';
import './Add3.scss';
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Add3: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'choose' | 'module'>('choose');

  const handleTabClick = (tab: 'choose' | 'module') => {
    setActiveTab(tab);
  };

  return (
    <div className="add3-page">
      {/* Sidebar */}
      <aside className="add3-sidebar">
        <div className="add3-logo">
          <img src={mathprepLogo} alt="MathPrep" width={24} height={24} />
          MathPrep
        </div>
        <nav className="add3-nav">
          <ul>
            <li className="add3-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="add3-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="add3-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="add3-nav-item add3-nav-item--active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="add3-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="add3-main">
        <h1>Add to Existing Course</h1>
        <h3 className="add3-step-title">Step 3: Video or Text Content</h3>

        {/* Tabs */}
        <div className="add3-tabs">
          <button
            className={`add3-tab ${activeTab === 'choose' ? 'add3-tab--active' : ''}`}
            onClick={() => handleTabClick('choose')}
          >
            <b>Choose Existing</b>
          </button>
          <button
            className={`add3-tab ${activeTab === 'module' ? 'add3-tab--active' : ''}`}
            onClick={() => handleTabClick('module')}
          >
            <b>Module Contents</b>
          </button>
        </div>

        {/* Upload Section */}
        <div className="add3-upload-box">
          <p className="add3-upload-title">Upload Content</p>
          <div className="add3-drop-area">
            <div className="add3-upload-line">
              <i className="fas fa-upload add3-upload-icon"></i>
              <p>
                <strong><u>Click to upload</u></strong> or drag and drop
              </p>
            </div>
            <small>(MP4 maximum 900x400)</small> <br />
            <button className="add3-select-btn">Select File</button>
          </div>
        </div>

        {/* Upload Button */}
        <div className="add3-btn-container">
          <button className="add3-upload-btn">Upload Content</button>
        </div>
      </main>
    </div>
  );
};

export default Add3;
