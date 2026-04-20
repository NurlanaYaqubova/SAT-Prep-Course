import React, { useState } from "react";
import "./Edit6.scss"; // Stil dosyasını import et
import mathprepLogo from "./mathprep.png"; // Şəkil importu
import natureLogo from "./nature.png";
import fatrowsLogo from "./fatrows.png";
import fatrowsrightLogo from "./fatrowsright.png";
import rowverticalLogo from "./rowvertical.png";
import rowverticalupLogo from "./rowverticalup.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";
// Edit7 Bileşeni
const Edit6: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("image");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h1>
          <img src={mathprepLogo} alt="MathPrep Logo icon" /> MathPrep
        </h1>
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
        <button className="logout">
          <i className="fas fa-right-from-bracket"></i> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2>Edit New SAT Math Question</h2>

        {/* Tab Buttons */}
        <div className="tab-buttons">
          <button
            className={`tab ${activeTab === "image" ? "active" : ""}`}
            onClick={() => handleTabClick("image")}
          >
            Image
          </button>
          <button
            className="tab"
            onClick={() => {}}
          >
            Text
          </button>
        </div>

        {/* Content Area */}
        <div className="content-area">
          {activeTab === "image" ? (
            <>
              <img
                src={natureLogo}
                alt="Question Illustration icon"
                className="question-image"
              />
              <p className="question-text">
                Lorem ipsum dolor sit amet consectetur. Ut eget gravida mi enim sagittis
                nunc nulla mauris et. Elit consequat enim ultrices praesent. Posuere turpis
                fusce sit blandit dolor scelerisque urna molestie vestibulum. Nec in id tellus
                dui pulvinar elementum quam enim. Varius lobortis turpis in et nibh. Proin nisl
                tincidunt tellus sit mauris. Convallis sit et massa eget interdum mollis duis
                ut. Odio eu sem eu duis interdum ultrices habitant lorem massa. Tincidunt eu
                consectetur aliquam massa et sit neque scelerisque.
              </p>
            </>
          ) : (
            <></>
          )}
        </div>

        {/* View Toggle */}
        <div className="view-toggle">
          <button title="Single View">
            <img src={rowverticalLogo} alt="Single View icon" />
          </button>
          <button title="Grid View">
            <img src={fatrowsLogo} alt="Grid View" />
          </button>
          <button title="List View">
            <img src={rowverticalupLogo} alt="List View" />
          </button>
          <button title="Detail View">
            <img src={fatrowsrightLogo} alt="Detail View" />
          </button>
        </div>

        {/* Button Group */}
        <div className="button-group">
          <button className="cancel">Cancel</button>
          <button className="next">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Edit6;
