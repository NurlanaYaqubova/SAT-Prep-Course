import React from "react";
import "./Course6.scss"; // Adjust the path as needed
import mathprepLogo from "./mathprep.png";
import bLogo from "./b.png";
import videoLogo from "./video.png";
import moduleLogo from "./module.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course6: React.FC = () => {
  // Örnek modül verileri (ileride props veya context ile dinamik hale getirilebilir)
  const modules = [
    { type: 'video', text: 'Quiz-Solving Equations with Square root.', format: 'MP4' },
    { type: 'text', text: 'Quadratic Formula Guide' },
    { type: 'video', text: 'Quiz-Solving Equations with Square root.', format: 'MP4' },
    { type: 'text', text: 'Quadratic Formula Guide' },
    { type: 'video', text: 'Quiz-Solving Equations with Square root.', format: 'MP4' },
  ];

  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="Logo" />
          <h2>MathPrep</h2>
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
          <i className="fas fa-sign-out-alt"></i> <b>Logout</b>
        </a>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <span className="breadcrumb-item">Continue create course</span>
          <span className="breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="breadcrumb-item">Module List</span>
          <span className="breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="breadcrumb-item">SAT Math Quiz 1</span>
        </nav>

        <h1>Module List</h1>

        {/* Progress Steps */}
        <div className="step-progress-bar">
          <div className="step active">
            <div className="circle"></div>
            <span className="label">Module List</span>
          </div>
          <div className="line"></div>
          <div className="step active">
            <div className="circle"></div>
            <span className="label">Add Video/Text</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Module Contents</span>
          </div>
        </div>

        {/* Module List Items */}
        <div className="module-list">
          {modules.map((module, index) => (
            <div key={index} className={`module-item ${module.type}`}>
              <img
                src={module.type === 'video' ? videoLogo : bLogo}
                alt={module.type}
              />
              <span className="module-text">
                {module.text}
                {module.format && <b> {module.format}</b>}
              </span>
              <span className="icon-col">
                <img src={moduleLogo} alt="module icon" />
              </span>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button className="page-btn" disabled>
            <i className="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <span className="dots">...</span>
          <button className="page-btn">9</button>
          <button className="page-btn">10</button>
          <button className="page-btn">
            Next <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {/* Create Module Button */}
        <button className="module-create-btn">Module updated</button>
      </main>
    </div>
  );
};

export default Course6;
