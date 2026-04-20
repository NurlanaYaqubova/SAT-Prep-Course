import React from "react";
import "./Course5.scss"; // CSS faylını import edirsən
import mathprepLogo from "./mathprep.png";
import linkIcon from './link.png';
import olIcon from './ol.png';
import bIcon from './b.png';
import iIcon from './i.png';
import uIcon from './u.png';;
import textIcon from './text.png';
import imageLogo from "./image.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course5: React.FC = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo" style={{ width: 30, height: 30 }} />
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
        <div className="breadcrumb">
          <span className="breadcrumb-item">Continue create course</span>
          <span className="breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="breadcrumb-item">Module List</span>
          <span className="breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="breadcrumb-item">SAT Math Quiz 1</span>
        </div>

        <h1>Module List</h1>
        <input type="text" className="module-input" placeholder="" />

        {/* Progress Steps */}
        <div className="step-progress-bar">
          <div className="step active">
            <div className="circle"></div>
            <span className="label">Module List</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Add Video/Text</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Module Contents</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button className="tab1">Video</button>
          <button className="tab active">Text</button>
        </div>

        {/* Insert Content */}
        <div className="insert-container">
          <div className="insert-header">
            <span>Insert Content</span>
          </div>

          <div className="editor-toolbar">
            <select>
              <option>Normal</option>
            </select>
            <img src={bIcon} alt="Bold" />
            <img src={iIcon} alt="Italic" />
            <img src={uIcon} alt="Underline" />
            <img src={linkIcon}alt="Link" />
            <img src={imageLogo} alt="Image" />
            <img src={olIcon} alt="Ordered List" />
            <img src={uIcon} alt="Unordered List" />
            <img src={textIcon} alt="Text" />
          </div>

          <textarea className="editor-textarea" placeholder="Write something"></textarea>

          {/* Form Fields */}
          <div className="form-group">
            <div className="form-item">
              <label>Title</label>
              <input type="text" placeholder="Title of the material" />
            </div>
            <div className="form-item">
              <label>Level</label>
              <input type="text" placeholder="Enter level" />
            </div>
          </div>

          <div className="form-group">
            <div className="form-item">
              <label>Related Topic(s)</label>
              <select>
                <option>Related topic(s)</option>
              </select>
            </div>
            <div className="form-item">
              <label>Duration</label>
              <input type="text" placeholder="Enter duration" />
            </div>
          </div>
        </div>

        {/* Dropdown */}
        <div className="dropdown-section">
          <div className="dropdown-toggle">
            <i className="fa-solid fa-bold"></i> Quadratic Formula Guide
          </div>
        </div>

        {/* Add Video Button */}
        <button className="add-video-btn">
          <i className="fa-solid fa-plus"></i> Add video
        </button>

        {/* Bottom Buttons */}
        <div className="bottom-buttons">
          <button className="cancel">Cancel</button>
          <button className="next">Next</button>
        </div>
      </main>
    </div>
  );
};

export default Course5;
