import React from "react";
import "./Select.scss";
import mathprepLogo from "./mathprep.png";
import videoIcon from "./video.png";
import textIcon from "./vector.png";
import editIcon from "./pen.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const materials = [
  { title: "Solving Linear Equations", type: "Video", icon: videoIcon },
  { title: "Quadratic Formula Guide", type: "Text", icon: textIcon },
  { title: "Graphing Functions", type: "Video", icon: videoIcon },
  { title: "Polynomial Division", type: "Text", icon: textIcon },
];

const Select: React.FC = () => {
  return (
    <div className="select-container">
      <aside className="select-sidebar">
        <div className="select-logo">
          <img src={mathprepLogo} alt="" />
          MathPrep
        </div>
         <nav className="select-nav">
          <ul>
            <li className="select-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="select-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="select-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="select-nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="" className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      
      </aside>

      <main className="select-main-content">
        <h1>Edit Course Material</h1>

        <div className="select-steps">
          <div className="select-step">
            <label htmlFor="courseSelect">Step 1: Select Course</label>
            <select id="courseSelect">
              <option>Select Course</option>
            </select>
          </div>

          <div className="select-step">
            <label htmlFor="moduleSelect">Step 2: Select Course Module</label>
            <select id="moduleSelect">
              <option>Which Module</option>
            </select>
          </div>
        </div>

        <div className="select-materials">
          <h3>Step 2.1: Choose Specific Material</h3>

          <ul className="select-material-list">
            {materials.map((item, index) => (
              <li key={index}>
                <div className="select-icon">
                  <img src={item.icon} alt={`${item.type} Icon`} />
                </div>
                <div className="select-text">
                  <p className="title">{item.title}</p>
                  <p className="type">{item.type}</p>
                </div>
                <button className="edit-btn" type="button">
                  <img src={editIcon} alt="Edit" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="select-action-buttons">
          <button type="button" className="cancel-btn">
            Cancel
          </button>
          <button type="button" className="next-btn">
            Next
          </button>
        </div>
      </main>
    </div>
  );
};

export default Select;
