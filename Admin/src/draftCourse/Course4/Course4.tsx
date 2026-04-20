import React, { useState } from "react";
import "./Course4.scss";
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course4: React.FC = () => {
  const [activeToggle, setActiveToggle] = useState<"video" | "text">("video");

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-section">
          <img src={mathprepLogo} alt="Mathprep Logo" />
          <b>
            <span>Mathprep</span>
          </b>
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
        <div className="logout-section">
          <a href="#" className="logout-link">
            <i className="fas fa-sign-out-alt"></i> Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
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

        <h1 className="page-title">Module List</h1>

        {/* Progress Bar */}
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

        {/* Video/Text Toggle */}
        <div className="toggle-buttons">
          <button
            className={activeToggle === "video" ? "active" : ""}
            onClick={() => setActiveToggle("video")}
          >
            Video
          </button>
          <button
            className={activeToggle === "text" ? "active" : ""}
            onClick={() => setActiveToggle("text")}
          >
            Text
          </button>
        </div>

        {/* Upload Form */}
        <section className="upload-section">
          <h1>Upload Content</h1>
          <i className="fas fa-chevron-up"></i>
          <div className="upload-box">
            <h1>
              <strong>
                <a href="#">
                  <u>Click to upload</u>
                </a>
              </strong>{" "}
              or drag and drop
            </h1>
            <i className="fa-solid fa-arrow-up-from-bracket"></i>
            <p>(MP4 maximum 900x400)</p>
            <button>Select File</button>
          </div>

          <div className="form-grid">
            <div className="input-field">
              <label htmlFor="title">
                <b>Title</b>
              </label>
              <input type="text" id="title" placeholder="Title of the material" />
            </div>

            <div className="input-field">
              <label htmlFor="level">
                <b>Level</b>
              </label>
              <select id="level" defaultValue="">
                <option value="" disabled>
                  Enter level
                </option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="input-field">
              <label htmlFor="topic">
                <b>Related Topic(s)</b>
              </label>
              <select id="topic" defaultValue="">
                <option value="" disabled>
                  Related topic(s)
                </option>
                <option>Algebra</option>
                <option>Geometry</option>
                <option>Trigonometry</option>
              </select>
            </div>

            <div className="input-field">
              <label htmlFor="duration">
                <b>Duration</b>
              </label>
              <input type="text" id="duration" placeholder="Enter duration" />
            </div>
          </div>
        </section>

        <button className="add-btn">
          <i className="fa-solid fa-plus"></i> Add video
        </button>

        {/* Bottom Buttons */}
        <div className="action-buttons">
          <button className="cancel-btn">Cancel</button>
          <button className="next-btn">Next</button>
        </div>
      </main>
    </div>
  );
};

export default Course4;
