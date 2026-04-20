import React from "react";
import "./Insert.scss";
import mathprepLogo from "./mathprep.png";
import linkLogo from "./link.png";
import olLogo from "./ol.png";
import ulLogo from "./ul.png";
import textLogo from "./text.png";
import imageLogo from "./image.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Insert: React.FC = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          <img src={mathprepLogo} alt="" />
          MathPrep
        </h2>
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
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1>Add to Existing Course</h1>
        <h2 className="step">Step 3: Video or Text Content</h2>

        <div className="editor">
          <label>Insert Content</label>

          <div className="toolbar">
            <select className="toolbar-select">
              <option>Normal</option>
            </select>

            <button className="toolbar-btn" title="Bold">
              <b><i className="fa-solid fa-bold"></i></b>
            </button>
            <button className="toolbar-btn" title="Italic">
              <i className="fa-solid fa-italic"></i>
            </button>
            <button className="toolbar-btn" title="Underline">
              <u><i className="fa-solid fa-underline"></i></u>
            </button>
            <button className="toolbar-btn" title="Insert Link">
              <img src={linkLogo} alt="Insert Link" />
            </button>
            <button className="toolbar-btn" title="Insert Image">
              <img src={imageLogo} alt="Insert Image" />
            </button>
            <button className="toolbar-btn" title="Bullet List">
              <img src={ulLogo} alt="Bullet List" />
            </button>
            <button className="toolbar-btn" title="Numbered List">
              <img src={olLogo} alt="Numbered List" />
            </button>
            <button className="toolbar-btn" title="Clear Formatting">
              <img src={textLogo} alt="Clear Formatting" />
            </button>
          </div>

          <div
            className="text-editor"
            contentEditable
            spellCheck={false}
          >
            Write something
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Title</label>
            <input type="text" placeholder="Title of the material" />
          </div>
          <div className="form-group">
            <label>Level</label>
            <select>
              <option>Level</option>
            </select>
          </div>
          <div className="form-group">
            <label>Related Topic(s)</label>
            <select>
              <option>Related topic(s)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Order in Module</label>
            <input type="text" placeholder="Order in module" />
          </div>
        </div>

        <button className="add-btn">Add Content</button>
      </main>
    </div>
  );
};

export default Insert;
