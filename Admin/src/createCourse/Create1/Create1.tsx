import React, { useState } from 'react';
import './Create1.scss'; // You can rename and adapt your CSS to SCSS
import mathprepLogo from './mathprep.png';
import illustrationImage from './quiz-illustration.png';
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Create1: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'add'>('create');

  const handleTabSwitch = (tab: 'create' | 'add') => {
    setActiveTab(tab);
  };

  return (
    <div className="container">
      {/* Sidebar */}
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

      {/* Main Content */}
      <main className="main-content">
        <header className="page-header">
          <h1>Create Course</h1>
          <button className="create-btn">
            <i className="fa-solid fa-plus"></i> Create course
          </button>
        </header>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'create' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('create')}
          >
            Create course
          </button>
          <button
            className={`tab ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('add')}
          >
            Add to Existing Course
          </button>
        </div>

        {activeTab === 'create' && (
          <div className="tab-content">
            <div className="empty-state">
              <img src={illustrationImage} alt="Empty state" />
            </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="tab-content">
            <div className="empty-state">
              <img src={illustrationImage} alt="Empty state" />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Create1;
