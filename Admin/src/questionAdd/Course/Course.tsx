import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Course.scss"; // SCSS faylını düzgün import etdiyinizdən əmin olun
import mathprepLogo from "./mathprep.png"; // Şəkil importu
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Course: React.FC = () => {
  const navigate = useNavigate();
  const [answerType, setAnswerType] = useState<string>("");
  const handleNextClick = () => {
    window.location.href = "/Question1";
  };
  const handleCancelClick = () => {
    navigate("/");
  };
  return (
    <div className="course-container">
      {/* Sol Panel */}
      <aside className="course-sidebar">
        <div className="top-logo">
          <span>
            <img src={mathprepLogo} alt="MathPrep Logo" />
            MathPrep
          </span>
        </div>

        <nav className="nav">
          <ul>
            <li className="nav-item active">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="logout">
          <i className="fa-solid fa-right-from-bracket"></i> <b> Logout</b>
        </button>
      </aside>

      {/* Sağ Panel */}
      <main className="course-main-content">
        <h1>Add New SAT Math Question</h1>

        <form className="question-form" onSubmit={(e) => e.preventDefault()}>
          {/* Topic */}
          <label className="custom-select-wrapper">
            <b>Topic</b>
            <div className="custom-select">
              <select defaultValue="">
                <option disabled value="">
                  Select Topic
                </option>
              </select>
              <span className="custom-arrow">
                <i className="fas fa-chevron-up"></i>
                <i className="fas fa-chevron-down"></i>
              </span>
            </div>
          </label>

          {/* Answer Type */}
          <label className="custom-select-wrapper">
            <b>Choose question answer type</b>
            <div className="custom-select">
              <select
                id="answerType"
                value={answerType}
                onChange={(e) => setAnswerType(e.target.value)}
              >
                <option value="select">Select Course</option>
                <option value="openEnded">Open ended</option>
                <option value="variants">Variants</option>
              </select>
              <span className="custom-arrow">
                <i className="fas fa-chevron-up"></i>
                <i className="fas fa-chevron-down"></i>
              </span>
            </div>
          </label>

          {/* Difficulty */}
          <label className="custom-select-wrapper">
            <b>Question Level</b>
            <div className="custom-select">
              <select defaultValue="">
                <option disabled value="">
                  Select Difficulty
                </option>
              </select>
              <span className="custom-arrow">
                <i className="fas fa-chevron-up"></i>
                <i className="fas fa-chevron-down"></i>
              </span>
            </div>
          </label>

          {/* Explanation Video Upload */}
          <label className="upload-box">
            <b>Explanation Video (Optional)</b>
            <div className="upload-area">
              <i className="fa-solid fa-arrow-up-from-bracket"></i>
              <div className="upload-texts">
                <span className="main-text">
                  <strong>
                    <u>Click to upload</u> or drag and drop
                  </strong>
                </span>
                <span className="sub-text">
                  <b>(SVG, JPG, PNG, or gif maximum 900×400)</b>
                </span>
              </div>
            </div>
          </label>

          {/* Buttons */}
          <div className="button-container">
            <button type="button" className="cancel-btn" onClick={handleCancelClick}>
              Cancel
            </button>
            <button
              type="button"
              className="next-btn"
              onClick={handleNextClick}
            >
              Next
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Course;
