import React from 'react';
import './Quiz5.scss';
import mathprepLogo from './mathprep.png';
import moduleLogo from './module.png';
import vectorLogo from './vector.png';
import videoLogo from './video.png';
import questionLogo from "./questionlogo.png"; 
import quizLogo from "./quizlogo.png"; 

const moduleData = [
  'video', 'vector', 'video', 'video', 'vector', 'vector',
  'video', 'vector', 'video', 'video', 'vector'
];

const Quiz5: React.FC = () => {
  return (
    <div className="quiz5-layout">
      <div className="quiz5-sidebar">
        <h2 className="quiz5-logo">
          <img src={mathprepLogo} alt="MathPrep" /> MathPrep
        </h2>
        <nav className="quiz5-navigation">
          <ul>
            <li className="quiz5-navigation-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="quiz5-navigation-item quiz5-navigation-item--active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="quiz5-navigation-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="quiz5-navigation-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="quiz5-logout">
          <i className="fa-solid fa-right-from-bracket"></i> <b>Logout</b>
        </button>
      </div>

      <div className="quiz5-main">
        <div className="quiz5-header">
          <h1>Course modules</h1>
          <button className="quiz5-create-quiz">Create Quiz</button>
        </div>

        <div className="quiz5-module-list">
          {moduleData.map((type, index) => (
            <div className="quiz5-module-row" key={index}>
              <div className={`quiz5-module ${type === "video" ? "quiz5-module--video" : ""}`}>
                <div className="quiz5-module-icon">
                  <span className="quiz5-module-symbol">
                    <img src={type === "video" ? videoLogo : vectorLogo} alt="" />
                  </span>
                  <span className="quiz5-module-text">
                    {type === "video" ? (
                      "Quiz-Solving Equations with Square root.MP4"
                    ) : (
                      <b>Quadratic Formula Guide</b>
                    )}
                  </span>
                </div>
              </div>
              <button className="quiz5-module-handle">
                <img src={moduleLogo} alt="Drag module" />
              </button>
            </div>
          ))}
        </div>

        <div className="quiz5-actions">
          <button className="quiz5-show-more">Show more</button>
        </div>
      </div>
    </div>
  );
};

export default Quiz5;
