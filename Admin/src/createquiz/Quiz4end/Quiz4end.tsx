import React from "react";
import "./Quiz4end.scss";
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./questionlogo.png"; 
import quizLogo from "./quizlogo.png"; 
import videoLogo from "./video.png"; 
const Quiz4end: React.FC = () => {
  return (
    <div className="quiz4end-layout">
      <aside className="quiz4end-sidebar">
        <div className="quiz4end-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <span>MathPrep</span>
        </div>
        <nav className="quiz4end-navigation">
          <ul>
            <li className="quiz4end-navigation-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="quiz4end-navigation-item quiz4end-navigation-item--active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="quiz4end-navigation-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="quiz4end-navigation-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="quiz4end-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </aside>

      <main className="quiz4end-main">
        <h1>Create Quiz</h1>
        <p className="quiz4end-subtitle">
          Select questions for your quiz based on the filters applied.
        </p>

        <section className="quiz4end-filter-panel">
          <h2>Filters</h2>

          <div className="quiz4end-form-group">
            <label htmlFor="chapter">Chapter/General</label>
            <select id="chapter">
              <option>Select associate with Chapter</option>
            </select>
          </div>

          <div className="quiz4end-form-group">
            <label htmlFor="bundle">Bundles</label>
            <select id="bundle">
              <option>Select Bundle</option>
            </select>
          </div>

          <div className="quiz4end-form-group">
            <label htmlFor="topics">Topics</label>
            <select id="topics">
              <option>Select Topics</option>
            </select>
          </div>

          <div className="quiz4end-form-group">
            <label htmlFor="module">Chapter/Module</label>
            <select id="module">
              <option>Select Chapter/Module</option>
            </select>
          </div>

          <div className="quiz4end-form-group">
            <label htmlFor="keywords">Keywords</label>
            <input type="text" id="keywords" placeholder="Enter Keywords" />
          </div>

          <div className="quiz4end-form-group">
            <label htmlFor="action">Type of Action Create/Add</label>
            <select id="action">
              <option>Select Action</option>
            </select>
          </div>

          <button className="quiz4end-create-btn">Create Quiz</button>
        </section>
      </main>
    </div>
  );
};

export default Quiz4end;
