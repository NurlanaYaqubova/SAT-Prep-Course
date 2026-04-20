import React from "react";
import "./Add2.scss";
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

const Add2: React.FC = () => {
  return (
    <div className="add2-page">
      <aside className="add2-sidebar">
        <div className="add2-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          MathPrep
        </div>
         <nav className="add2-nav">
          <ul>
            <li className="add2-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="add2-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="add2-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="add2-nav-item add2-nav-item--active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="" className="add2-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      
      </aside>

      <main className="add2-main">
        <h1>Add to Existing Course</h1>

        <div className="add2-steps">
          <div className="add2-step">
            <label htmlFor="courseSelect">Step 1: Select Course</label>
            <select id="courseSelect">
              <option>Select Course</option>
            </select>
          </div>

          <div className="add2-step">
            <label htmlFor="moduleSelect">Step 2: Select Course Module</label>
            <select id="moduleSelect">
              <option>Which Module</option>
            </select>
          </div>
        </div>

        <div className="add2-materials">
          <h3>Step 2.1: Choose Specific Material</h3>

          <ul className="add2-material-list">
            {materials.map((item, index) => (
              <li key={index}>
                <div className="add2-icon">
                  <img src={item.icon} alt={`${item.type} Icon`} />
                </div>
                <div className="add2-text">
                  <p className="add2-title">{item.title}</p>
                  <p className="add2-type">{item.type}</p>
                </div>
                <button className="add2-edit-btn" type="button">
                  <img src={editIcon} alt="Edit" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="add2-action-buttons">
          <button type="button" className="add2-cancel-btn">
            Cancel
          </button>
          <button type="button" className="add2-next-btn">
            Next
          </button>
        </div>
      </main>
    </div>
  );
};

export default Add2;
