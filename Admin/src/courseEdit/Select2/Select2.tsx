import React from "react";
import "./Select2.scss";
import mathprepLogo from "./mathprep.png";
import videoLogo from "./video.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Select2: React.FC = () => {
  return (
    <div className="select2-container">
      {/* Sidebar */}
      <aside className="select2-sidebar">
        <div className="select2-logo">
          <img src={mathprepLogo} alt="" />
          MathPrep
        </div>
        <nav className="select2-nav">
                  <ul>
                    <li className="select2-nav-item">
                     <img src={questionLogo} alt="" />
                      <span>Questions</span>
                    </li>
                    <li className="select2-nav-item">
                      <img src={quizcreateLogo} alt="" />
                      <span>Quiz</span>
                    </li>
                    <li className="select2-nav-item">
                      <i className="fa-solid fa-graduation-cap"></i>
                      <span>All Student</span>
                    </li>
                    <li className="select2-nav-item active">
                      <img src={videocreateLogo} alt="" />
                      <span>Create Course</span>
                    </li>
                  </ul>
                </nav>
        <a href="#" className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="select2-main-content">
        <h1>Edit Course</h1>
        <h2 className="step">Step 3: Video or Text Content</h2>

        {/* Tabs */}
        <div className="select2-tabs">
          <button className="tab">
            <b>Choose Existing</b>
          </button>
          <button className="tab active">
            <b>Module Contents</b>
          </button>
        </div>

        {/* Material Items */}
        <div className="select2-material-list">
          {/* First (Expanded) */}
          <div className="select2-material-item expanded">
            <div className="select2-material-header">
              <div className="select2-left">
                <img src={videoLogo} alt="" />
                Quiz-Solving Equations with Square root.
                <p>MP4</p>
              </div>
              <div className="right">
                <img src="module.png" alt="" />
              </div>
            </div>
            <div className="select2-material-body">
              <div className="select2-left">
                <input type="text" placeholder="Title of the material" />
                <select>
                  <option>Related topic(s)</option>
                </select>
              </div>
              <div className="right">
                <select>
                  <option>Level</option>
                </select>
                <input type="text" placeholder="Order in module" />
              </div>
            </div>
          </div>

          {/* Collapsed Items */}
          {Array.from({ length: 3 }).map((_, idx) => (
            <div className="select2-material-item" key={idx}>
              <div className="select2-material-header">
                <div className="select2-left">
                  <img src={videoLogo} alt="" />
                  Quiz-Solving Equations with Square root.
                  <p>MP4</p>
                </div>
                <div className="right">
                  <img src="module.png" alt="" />
                </div>
              </div>
            </div>
          ))}

          <button className="show-more">Show more</button>
        </div>
      </main>
    </div>
  );
};

export default Select2;
