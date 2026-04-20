import React, { useState } from "react";
import "./Edit5.scss";
import mathprepLogo from "./mathprep.png"; // Şəkil importu
import linkLogo from "./link.png";
import imageLogo from "./image.png";
import olLogo from "./ol.png";
import ulLogo from "./ul.png";
import textLogo from "./text.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Edit5: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("text");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const handleNextClick = () => {
    window.location.href = "question3.html"; // Burada yönləndirmək istədiyin səhifəni yaz
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
         <nav className="nav">
          <ul>
            <li className="nav-item active">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button type="button" className="logout">
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2>Edit New SAT Math Question</h2>

        {/* Tabs */}
        <div className="tabs">
          <button type="button"
            className={`tab ${activeTab === "image" ? "active" : ""}`}
            onClick={() => handleTabClick("image")}
          >
            Image
          </button>
          <button type="button"
            className={`tab ${activeTab === "text" ? "active" : ""}`}
            onClick={() => handleTabClick("text")}
          >
            Text
          </button>
        </div>

        {/* Editor Toolbar */}
        <div className="editor-toolbar">
          <select>
            <option>Normal</option>
          </select>

          <button type="button" title="Bold">
            <i className="fas fa-bold"></i>
          </button>
          <button type="button" title="Italic">
            <i className="fas fa-italic"></i>
          </button>
          <button type="button" title="Underline">
            <i className="fas fa-underline"></i>
          </button>
          <button type="button" title="Link">
            <img src={linkLogo} alt="Link icon" />
          </button>
          <button type="button" title="Image">
            <img src={imageLogo} alt="Image icon" />
          </button>
          <button type="button" title="Ordered List">
            <img src={olLogo} alt="Ordered List icon" />
          </button>
          <button type="button" title="Code">
            <img src={ulLogo} alt="Code icon" />
          </button>
          <button type="button" title="Formula">
            <img src={textLogo} alt="Formula icon" />
          </button>
        </div>

        {/* Textarea */}
        <textarea placeholder="Write something"></textarea>

        {/* Buttons */}
        <div className="button-group">
          <button type="button" className="cancel">Cancel</button>
          <button type="button" className="next" onClick={handleNextClick}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Edit5;
