import React from "react";
import "./Create5.scss"; // CSS faylını import edirsən
import mathprepLogo from "./mathprep.png";
import linkIcon from './link.png';
import olIcon from './ol.png';
import bIcon from './b.png';
import iIcon from './i.png';
import uIcon from './u.png';
import textIcon from './text.png';
import imageLogo from "./image.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Create5: React.FC = () => {
  return (
    <div className="create5-container">
      {/* Sidebar */}
      <aside className="create5-sidebar">
        <div className="create5-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" style={{ width: 30, height: 30 }} />
          <h2>MathPrep</h2>
        </div>
         <nav className="create5-nav">
          <ul>
            <li className="create5-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="create5-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="create5-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="create5-nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="create5-logout">
          <i className="fas fa-sign-out-alt"></i> <b>Logout</b>
        </a>
      </aside>

      {/* Main Content */}
      <main className="create5-main-content">
        {/* Breadcrumb */}
        <div className="create5-breadcrumb">
          <span className="create5-breadcrumb-item">Continue create course</span>
          <span className="create5-breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="create5-breadcrumb-item">Module List</span>
          <span className="create5-breadcrumb-separator">
            <i className="fa-solid fa-greater-than"></i>
          </span>
          <span className="create5-breadcrumb-item">SAT Math Quiz 1</span>
        </div>

        <h1>Module List</h1>
        <input type="text" className="create5-module-input" placeholder="" />

        {/* Progress Steps */}
        <div className="create5-step-progress-bar">
          <div className="create5-step active">
            <div className="create5-circle"></div>
            <span className="create5-label">Module List</span>
          </div>
          <div className="create5-line"></div>
          <div className="create5-step">
            <div className="create5-circle"></div>
            <span className="create5-label">Add Video/Text</span>
          </div>
          <div className="create5-line"></div>
          <div className="create5-step">
            <div className="create5-circle"></div>
            <span className="create5-label">Module Contents</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="create5-tabs">
          <button className="create5-tab1">Video</button>
          <button className="create5-tab active">Text</button>
        </div>

        {/* Insert Content */}
        <div className="create5-insert-container">
          <div className="create5-insert-header">
            <span>Insert Content</span>
          </div>

          <div className="create5-editor-toolbar">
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

          <textarea className="create5-editor-textarea" placeholder="Write something"></textarea>

          {/* Form Fields */}
          <div className="create5-form-group">
            <div className="create5-form-item">
              <label>Title</label>
              <input type="text" placeholder="Title of the material" />
            </div>
            <div className="create5-form-item">
              <label>Level</label>
              <input type="text" placeholder="Enter level" />
            </div>
          </div>

          <div className="create5-form-group">
            <div className="create5-form-item">
              <label>Related Topic(s)</label>
              <select>
                <option>Related topic(s)</option>
              </select>
            </div>
            <div className="create5-form-item">
              <label>Duration</label>
              <input type="text" placeholder="Enter duration" />
            </div>
          </div>
        </div>

        {/* Dropdown */}
        <div className="create5-dropdown-section">
          <div className="create5-dropdown-toggle">
            <i className="fa-solid fa-bold"></i> Quadratic Formula Guide
          </div>
        </div>

        {/* Add Video Button */}
        <button className="create5-add-video-btn">
          <i className="fa-solid fa-plus"></i> Add video
        </button>

        {/* Bottom Buttons */}
        <div className="create5-bottom-buttons">
          <button className="create5-cancel">Cancel</button>
          <button className="create5-next">Next</button>
        </div>
      </main>
    </div>
  );
};

export default Create5;
