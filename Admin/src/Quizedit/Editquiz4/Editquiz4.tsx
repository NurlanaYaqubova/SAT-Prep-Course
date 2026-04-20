import React from "react";
import "./Editquiz4.scss"; // SCSS faylını ayrıca yaratmalısan
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./questionlogo.png";
import videoLogo from "./video.png";
import quizLogo from "./quizlogo.png";

const Editquiz4: React.FC = () => {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="Logo" className="logo-icon" />
          <span className="logo-text">MathPrep</span>
        </div>
        <nav className="nav">
          <ul>
            <li className="nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item active">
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
        <div className="logout">
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="content">
        <h1>Edit General Quiz</h1>
        <p className="subtitle">
          Select questions for your quiz based on the filters applied.
        </p>

        <div className="form-section">
          <h2>Filters</h2>
          <form>
            <div className="form-group">
              <label>Quiz name</label>
              <input type="text" placeholder="Enter text here" />
            </div>

            <div className="form-group icon-input">
              <label>Quiz level</label>
              <input type="text" placeholder="Enter text here" />
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="form-group icon-input">
              <label>Topics</label>
              <input type="text" placeholder="Enter text here" />
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="form-group">
              <label>Keywords</label>
              <input type="text" placeholder="Enter text here" />
            </div>

            <div className="buttons">
              <button type="submit" className="next-btn">Edit Quiz</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Editquiz4;
