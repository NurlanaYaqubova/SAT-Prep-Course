import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Question3.scss"; // CSS/SCSS stilini import edirik (əgər SCSS istifadə edirsənsə)
import mathprepLogo from "./mathprep.png"; // Şəkil importu
import natureLogo from "./nature.png";
import fatrowsLogo from "./fatrows.png";
import fatrowsrightLogo from "./fatrowsright.png";
import rowverticalLogo from "./rowvertical.png";
import rowverticalupLogo from "./rowverticalup.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Question3: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("image");
  const [viewMode, setViewMode] = useState<string>("default-view");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const handleViewToggle = (view: string) => {
    if (view === "single") {
      setViewMode("default-view"); // image yuxarıda, mətn aşağıda
    } else if (view === "grid") {
      setViewMode("grid-view"); // şəkil sola, mətn sağa
    } else if (view === "list") {
      setViewMode("down-view"); // şəkil aşağıda, mətn yuxarıda
    } else if (view === "detail") {
      setViewMode("right-view"); // şəkil sağda, mətn solda
    } else {
      setViewMode("default-view");
    }
  };

  const handleNextClick = () => {
    window.location.href = "/Question4";
  };
  return (
    <div className="q3-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h1>
          <img src={mathprepLogo} alt="MathPrep Logo icon" />
          MathPrep
        </h1>
        <nav className="nav">
          <ul>
            <li className="nav-item active">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item" onClick={() => navigate("/Question1") }>
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item" onClick={() => navigate("/Questionadd") }>
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item" onClick={() => navigate("/Course") }>
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="logout" onClick={() => navigate("/") }>
          <i className="fas fa-right-from-bracket"></i> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2>Add New SAT Math Question</h2>

        {/* Tab Buttons */}
        <div className="tab-buttons">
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

        {/* Content Area */}
        <div className={`content-area ${viewMode}`}>
          <img
            src={natureLogo}
            alt="Question Illustration"
            className="question-image"
          />
          <p className="question-text">
            Lorem ipsum dolor sit amet consectetur. Ut eget gravida mi enim sagittis nunc nulla
            mauris et. Elit consequat enim ultrices praesent. Posuere turpis fusce sit blandit
            dolor scelerisque urna molestie vestibulum. Nec in id tellus dui pulvinar elementum
            quam enim. Varius lobortis turpis in et nibh. Proin nisl tincidunt tellus sit
            mauris. Convallis sit et massa eget interdum mollis duis ut. Odio eu sem eu duis
            interdum ultrices habitant lorem massa. Tincidunt eu consectetur aliquam massa et
            sit neque scelerisque.
          </p>
        </div>

        {/* View Toggle */}
        <div className="view-toggle">
          <button title="Single View" onClick={() => handleViewToggle("single")}>
            <img src={rowverticalLogo} className="up" alt="Single View" />
          </button>
          <button title="Grid View" onClick={() => handleViewToggle("grid")}>
            <img src={fatrowsLogo} className="left" alt="Grid View" />
          </button>
          <button title="List View" onClick={() => handleViewToggle("list")}>
            <img src={rowverticalupLogo} className="down" alt="List View" />
          </button>
          <button title="Detail View" onClick={() => handleViewToggle("detail")}>
            <img src={fatrowsrightLogo} className="right" alt="Detail View" />
          </button>
        </div>

        {/* Buttons */}
        <div className="button-group">
          <button className="cancel" onClick={() => navigate("/Question2")}>Cancel</button>
          <button className="next" onClick={handleNextClick}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default Question3;
