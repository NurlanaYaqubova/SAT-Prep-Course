import React, { useState } from "react";
import "./Add1.scss";
import mathprepLogo from "./mathprep.png";
import quizIllustration from "./quiz-illustration.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Add1: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"create" | "add">("create");

  const handleTabSwitch = (tab: "create" | "add") => {
    setActiveTab(tab);
  };

  return (
    <div className="add1-page">
      <aside className="add1-sidebar">
        <div className="add1-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          MathPrep
        </div>
         <nav className="add1-nav">
          <ul>
            <li className="add1-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="add1-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="add1-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="add1-nav-item add1-nav-item--active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="" className="add1-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
        
      </aside>

      <main className="add1-main">
        <header className="add1-header">
          <h1>Create Course</h1>
          <button type="button" className="add1-create-btn">
            <i className="fa-solid fa-plus"></i> Create course
          </button>
        </header>

        <div className="add1-tabs">
          <button
            type="button"
            className={`add1-tab ${activeTab === "create" ? "add1-tab--active" : ""}`}
            onClick={() => handleTabSwitch("create")}
          >
            Create course
          </button>
          <button
            type="button"
            className={`add1-tab ${activeTab === "add" ? "add1-tab--active" : ""}`}
            onClick={() => handleTabSwitch("add")}
          >
            Add to Existing Course
          </button>
        </div>

        <div className="add1-tab-content">
          {activeTab === "create" && (
            <div className="add1-empty-state">
              <img src={quizIllustration} alt="Create course illustration" />
            </div>
          )}

          {activeTab === "add" && (
            <div className="add1-empty-state">
              <img
                src={quizIllustration}
                alt="Add to existing course illustration"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Add1;
