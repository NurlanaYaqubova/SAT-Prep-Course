import React from 'react';
import './Course1.scss';
import mathprepLogo from './mathprep.png';
import commentIcon from './comment.png';
import personIcon from './person.png';
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course1: React.FC = () => {
  return (
    <div className="course1-app">
      {/* Sidebar */}
      <aside className="course1-sidebar">
        <div className="course1-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>

        <nav className="course1-nav">
          <ul>
            <li className="course1-nav-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>

            <li className="course1-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>

            <li className="course1-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>

            <li className="course1-nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>

        <a className="course1-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main */}
      <main className="course1-main">
        <header className="course1-header">
          <h1>Create Course</h1>
          <button className="course1-create-btn">
            <i className="fa-solid fa-plus"></i> <strong>Create course </strong>
          </button>
        </header>

        <div className="course1-tabs">
          <button className="course1-tab active">Create course</button>
          <button className="course1-tab">Add to Existing Course</button>
        </div>

        <div className="course1-status">
          <button className="course1-status-btn">Draft</button>
        </div>

        <div className="course1-cards">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="course1-card" key={index}>
              <div className="course1-card-header">
                <span>English for SAT</span>
                <button className="course1-more-btn">
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </button>
              </div>

              <div className="course1-card-body">
                <p>Course overview</p>
                <p>
                  <img src={commentIcon} alt="" /> 5 Modul
                </p>
              </div>

              <div className="course1-card-footer">
                <img src={personIcon} alt="" />
                <span>Prashant Kumar Singh</span>
              </div>
            </div>
          ))}
        </div>

        <div className="course1-pagination">
         <button className="prev"> 
          <i className="fa-solid fa-arrow-left"></i> Previous </button> 
          <button className="page active">1</button> 
          <button className="page">2</button> <span>...</span> 
          <button className="page">9</button> 
          <button className="page">10</button> 
          <button className="next"> Next <i className="fa-solid fa-arrow-right"></i> 
            </button>
        </div>
      </main>
    </div>
  );
};

export default Course1;
