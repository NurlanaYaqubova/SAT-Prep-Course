import React from 'react';
import "./Course9.scss";
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Course9: React.FC = () => {
  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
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
        <a href="#" className="logout">
          <i className="fas fa-sign-out-alt"></i>
          Logout
        </a>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <h1>Continue create course</h1>

        <div className="step-progress-bar">
          <div className="step active">
            <div className="circle"></div>
            <span className="label">General Course details</span>
          </div>
          <div className="line"></div>
          <div className="step active">
            <div className="circle"></div>
            <span className="label">Modules</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Related topics</span>
          </div>
        </div>

        <section className="related-topics">
          <h2>Related topics</h2>
          <div className="topics-box">
            <p className="box-title">Choose topics</p>
            <form>
              <label>
                <input type="checkbox" defaultChecked /> Algebra
              </label>
              <label>
                <input type="checkbox" /> Geometry
              </label>
              <label>
                <input type="checkbox" /> Geometry
              </label>
              <label>
                <input type="checkbox" defaultChecked /> Algebra
              </label>
              <label>
                <input type="checkbox" /> Geometry
              </label>
              <label>
                <input type="checkbox" /> Geometry
              </label>
              <label>
                <input type="checkbox" defaultChecked /> Algebra
              </label>
              <label>
                <input type="checkbox" /> Geometry
              </label>
              <button type="submit" className="apply-btn">
                <i className="fa-solid fa-check"></i> Apply
              </button>
            </form>
          </div>
        </section>

        <div className="actions">
          <button className="btn draft">Save Draft</button>
          <button className="btn create">Create course</button>
        </div>
      </main>
    </div>
  );
};

export default Course9;
