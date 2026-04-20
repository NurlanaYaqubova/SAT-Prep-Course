import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Question2.scss";
import mathprepLogo from "./mathprep.png";
import linkLogo from "./link.png";
import imageLogo from "./image.png";
import olLogo from "./ol.png";
import ulLogo from "./ul.png";
import textLogo from "./text.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Question2: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("text");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "image") {
      window.location.href = "/Question1";
    }
  };

  const handleNextClick = () => {
    window.location.href = "/Question3";
  };

  const handleCancelClick = () => {
    navigate("/Question1");
  };

  return (
    <div className="q2-container">
      {/* Sidebar */}
      <div className="q2-sidebar">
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
              <span><img src="" alt="" />All Student</span>
            </li>
            <li className="nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>

        <button className="logout"><i className="fa-solid fa-right-from-bracket"></i> <b> Logout</b></button>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2>Add New SAT Math Question</h2>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "image" ? "active" : ""}`}
            onClick={() => handleTabClick("image")}
          >
            Image
          </button>
          <button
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

          <button title="Bold">B</button>
          <button title="Italic">I</button>
          <button title="Underline">U</button>
          <button title="Link">
            <img src={linkLogo} alt="Link icon" />
          </button>
          <button title="Image">
            <img src={imageLogo} alt="Image icon" />
          </button>
          <button title="Ordered List">
            <img src={olLogo} alt="Ordered List icon" />
          </button>
          <button title="Code">
            <img src={ulLogo} alt="Code icon" />
          </button>
          <button title="Formula">
            <img src={textLogo} alt="Formula icon" />
          </button>
        </div>

        {/* Textarea */}
        <textarea placeholder="Write something"></textarea>

        {/* Buttons */}
        <div className="button-group">
          <button className="cancel" onClick={handleCancelClick}>
            Cancel
          </button>
          <button className="next" onClick={handleNextClick}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Question2;
