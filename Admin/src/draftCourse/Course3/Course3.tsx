import React from "react";
import "./Course3.scss";
import mathprepLogo from "./mathprep.png";
import moduleLogo from "./module.png";
import penLogo from "./pen.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course3: React.FC = () => {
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

        {/* Progress Steps */}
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
            <span className="label">Releated topics</span>
          </div>
        </div>

        {/* Module Header */}
        <div className="module-header">
          <h2>Module List</h2>
          <button className="create-module">
            <i className="fa-solid fa-plus"></i> Add module
          </button>
        </div>

        {/* Module List */}
        <ul className="module-list">
          {[
            { id: 1, title: "Algebra Fundamentals" },
            { id: 2, title: "Geometry Essentials" },
            { id: 3, title: "Data Analysis Techniques" },
            { id: 4, title: "Advanced Problem Solving" },
            { id: 5, title: "Practice Exams" },
          ].map((module, index) => (
            <li className="module-item" key={module.id}>
              <div>
                <strong>Module {index + 1}</strong>
                <br />
                <span>{module.title}</span>
              </div>
              <div className="module-actions">
                <img src={moduleLogo} alt="Menu" />
                <img src={penLogo} alt="Edit" />
              </div>
            </li>
          ))}
        </ul>

        {/* Pagination */}
        <div className="pagination">
          <button disabled>← Previous</button>
          <button className="active">1</button>
          <button>2</button>
          <span>...</span>
          <button>9</button>
          <button>10</button>
          <button>Next →</button>
        </div>

        {/* Bottom Actions */}
        <div className="actions">
          <button className="cancel">Cancel</button>
          <button className="next">Next</button>
        </div>
      </main>
    </div>
  );
};

export default Course3;
