import React from "react";
import "./Quiz1.scss";
import quizillustLogo from "./quiz-illustration.png";
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./questionlogo.png"; 
import quizLogo from "./quizlogo.png"; 
import videoLogo from "./video.png"; 
const Quiz1: React.FC = () => {
  return (
    <div className="quiz1-layout">
      <aside className="quiz1-sidebar">
        <div className="quiz1-brand">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
        <nav className="quiz1-navigation">
          <ul>
            <li className="quiz1-navigation-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="quiz1-navigation-item quiz1-navigation-item--active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="quiz1-navigation-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="quiz1-navigation-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="quiz1-logout">
          <i className="fa-solid fa-right-from-bracket"></i>
          <b>Logout</b>
        </button>
      </aside>

      <main className="quiz1-main">
        <header className="quiz1-header">
          <h1>Quiz</h1>
          <button className="quiz1-create-button">
            <i className="fa-solid fa-plus"></i> Create quiz
          </button>
        </header>

        <div className="quiz1-illustration-wrapper">
          <img
            src={quizillustLogo}
            alt="Quiz Illustration"
            className="quiz1-illustration"
          />
        </div>
      </main>
    </div>
  );
};

export default Quiz1;
