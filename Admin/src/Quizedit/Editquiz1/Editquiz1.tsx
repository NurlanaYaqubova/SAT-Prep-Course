import React from "react";
import "./Editquiz1.scss"; // SCSS faylını ayrıca yaratmalısan
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./questionlogo.png";
import videoLogo from "./video.png";
import quizLogo from "./quizlogo.png";

const Editquiz1: React.FC = () => {
  return (
    <div className="editquiz1-layout">
      {/* Sidebar */}
      <aside className="editquiz1-sidebar">
        <div className="editquiz1-logo">
          <img src={mathprepLogo} alt="Logo" className="logo-icon" />
          <span className="logo-text">MathPrep</span>
        </div>
        <nav className="editquiz1-nav">
          <ul>
            <li className="editquiz1-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="editquiz1-nav-item active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="editquiz1-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="editquiz1-nav-item">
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
      <main className="editquiz1-content">
        <h1>Edit Quiz from Course</h1>
        <p className="subtitle">
          Select questions for your quiz based on the filters applied.
        </p>

        <div className="editquiz1-form-section">
          <h2>Filters</h2>
          <form>
            <div className="editquiz1-form-group">
              <label>Quiz name</label>
              <input type="text" placeholder="Enter text here" />
            </div>

            <div className="editquiz1-form-group icon-input">
              <label>Quiz level</label>
              <input type="text" placeholder="Enter text here" />
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="editquiz1-form-group icon-input">
              <label>Topics</label>
              <input type="text" placeholder="Enter text here" />
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="editquiz1-form-group icon-input">
              <label>Chapter/Module</label>
              <input type="text" placeholder="Enter text here" />
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="editquiz1-form-group">
              <label>Keywords</label>
              <input type="text" placeholder="Enter text here" />
            </div>

            <div className="editquiz1-buttons">
              <button type="button" className="cancel-btn">Cancel</button>
              <button type="submit" className="next-btn">Next</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Editquiz1;
