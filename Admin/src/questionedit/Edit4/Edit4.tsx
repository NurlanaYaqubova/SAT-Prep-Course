import React from "react";
import "./Edit4.scss"; // SCSS stilini daxil edin
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";
const Edit4: React.FC = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep icon" />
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
          {/* Font Awesome iconu artıq istifadə edilməyəcək, burda sadəcə mətni saxladıq */}
          <div>
          <i className="fa-solid fa-right-from-bracket"></i>
          </div>
          <span>Logout</span>
        </button>
      </div>

      {/* Main content */}
      <div className="main">
        <h2>Edit New SAT Math Question</h2>

        {/* Tabs for Image/Text */}
        <div className="tabs">
          <div className="tab active">Image</div>
          <div className="tab">Text</div>
        </div>

        {/* Upload Box */}
        <div className="upload-box">
          <div className="upload-icon">
            {/* Şəkil yükləmək üçün ikonu əvəzləmək üçün div istifadə edirik */}
            <div>
              <i className="fa-solid fa-arrow-up-from-bracket"></i>
           </div>
          </div>
          <div className="upload-text">
            <b><u>Click to upload</u> or drag and drop</b><br />
            <small>(SVG, JPG, PNG, or gif maximum 900x400)</small>
          </div>
        </div>

        {/* Button Group */}
        <div className="button-group">
          <button type="button" className="cancel">Cancel</button>
          <button type="button" className="next">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Edit4;
