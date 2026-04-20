import React from 'react';
import './Course8.scss'; // CSS dosyan aynı kalabilir
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course8: React.FC = () => {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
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
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="content">
        <h1>Continue create course</h1>

        {/* Step progress */}
        <div className="step-progress-bar">
          <div className="step active">
            <div className="circle"></div>
            <span className="label">General Course details</span>
          </div>
          <div className="line"></div>
          <div className="step active">
            <div className="circle"></div>
            <span className="label">Modules</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Related topics</span>
          </div>
        </div>

        <form>
          <label htmlFor="topics">Related topics</label>
          <select id="topics" name="topics">
            <option>Choose topics</option>
            <option>Algebra</option>
            <option>Geometry</option>
            <option>Data Analysis</option>
            <option>Problem Solving</option>
          </select>

          <div className="buttons">
            <button type="button" className="btn btn-secondary">Save Draft</button>
            <button type="submit" className="btn btn-primary">Create course</button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Course8;
