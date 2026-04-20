import React from "react";
import "./Add4.scss";
import mathprepLogo from "./mathprep.png";
import videoLogo from "./video.png";
import moduleLogo from "./module.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Add4: React.FC = () => {
  return (
    <div className="add4-page">
      {/* Sidebar */}
      <aside className="add4-sidebar">
        <div className="add4-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          MathPrep
        </div>
        <nav className="add4-nav">
          <ul>
            <li className="add4-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="add4-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="add4-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="add4-nav-item add4-nav-item--active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="add4-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="add4-main">
        <h1>Add to Existing Course</h1>
        <h2 className="add4-step">Step 3: Video or Text Content</h2>

        {/* Tabs */}
        <div className="add4-tabs">
          <button className="add4-tab">
            <b>Choose Existing</b>
          </button>
          <button className="add4-tab add4-tab--active">
            <b>Module Contents</b>
          </button>
        </div>

        {/* Material Items */}
        <div className="add4-material-list">
          {/* First (Expanded) */}
          <div className="add4-material-item add4-material-item--expanded">
            <div className="add4-material-header">
              <div className="add4-left">
                <img src={videoLogo} alt="" />
                Quiz-Solving Equations with Square root. <p>MP4</p>
              </div>
              <div className="add4-right">
                <img src={moduleLogo} alt="" />
              </div>
            </div>
            <div className="add4-material-body">
              <div className="add4-left">
                <input type="text" placeholder="Title of the material" />
                <select>
                  <option>Related topic(s)</option>
                </select>
              </div>
              <div className="add4-right">
                <select>
                  <option>Level</option>
                </select>
                <input type="text" placeholder="Order in module" />
              </div>
            </div>
          </div>

          {/* Collapsed Items */}
          {Array.from({ length: 3 }).map((_, idx) => (
            <div className="add4-material-item" key={idx}>
              <div className="add4-material-header">
                <div className="add4-left">
                  <img src={videoLogo} alt="" />
                  Quiz-Solving Equations with Square root. <p>MP4</p>
                </div>
                <div className="add4-right">
                  <img src={moduleLogo} alt="" />
                </div>
              </div>
            </div>
          ))}

          <button className="add4-show-more">Show more</button>
        </div>
      </main>
    </div>
  );
};

export default Add4;
