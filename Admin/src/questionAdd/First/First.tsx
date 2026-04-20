import React from "react";
import { useNavigate } from "react-router-dom";
import "./First.scss";
import mathprepLogo from "./mathprep.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";
const First: React.FC = () => {
  const navigate = useNavigate();
  const handleAddQuestion = () => {
    navigate("/Course");
  };

  return (
    <div className="first-container">
      <aside className="first-sidebar">
        <div className="first-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
        <nav className="first-nav">
          <ul>
            <li className="first-nav-item active">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="first-nav-item">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="first-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="first-nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="first-logout">
          <i className="fa-solid fa-right-from-bracket"></i> <b> Logout</b>
        </button>
      </aside>

      <main className="first-main-content">
        <header className="first-header">
          <h1>Questions</h1>
          <button className="first-add-question" onClick={handleAddQuestion}>
            <i className="fa-solid fa-plus"></i> Add Question
          </button>
        </header>

        <div className="questions-list">
          {/* Questions will appear here */}
        </div>
      </main>
    </div>
  );
};

export default First;
