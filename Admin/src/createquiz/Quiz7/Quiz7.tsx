import React from 'react';
import './Quiz7.scss';
import mathprepLogo from './mathprep.png';
import questionLogo from "./questionlogo.png"; 
import quizLogo from "./quizlogo.png"; 
import videoLogo from "./video.png"; 

const Quiz7: React.FC = () => {
  return (
    <div className="quiz7-layout">
      <aside className="quiz7-sidebar">
        <div className="quiz7-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
        <nav className="quiz7-navigation">
          <ul>
            <li className="quiz7-navigation-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="quiz7-navigation-item quiz7-navigation-item--active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="quiz7-navigation-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="quiz7-navigation-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="quiz7-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </aside>

      <main className="quiz7-main">
        <h1>Create Quiz</h1>
        <p className="quiz7-subtext">
          Select questions for your quiz based on the filters applied.
        </p>

        <h2>Filters</h2>

        <form className="quiz7-filters">
          <label htmlFor="chapter">Select Chapter/General</label>
          <select id="chapter" name="chapter">
            <option>General question</option>
          </select>

          <label htmlFor="bundle">Bundles</label>
          <select id="bundle" name="bundle">
            <option>Select Bundle</option>
          </select>

          <label htmlFor="action">Type of Action Create/Add</label>
          <select
            id="action"
            name="action"
            defaultValue="Adding to existing General Quizz"
          >
            <option>Select Action</option>
            <option disabled>Create new General Quizz</option>
            <option>Adding to existing General Quizz</option>
          </select>

          <label htmlFor="topics">Topics</label>
          <select id="topics" name="topics">
            <option>Select Topics</option>
          </select>

          <label htmlFor="keywords">Keywords</label>
          <input
            type="text"
            id="keywords"
            name="keywords"
            placeholder="Enter Keywords"
          />
        </form>

        <div className="quiz7-buttons">
          <button type="button" className="quiz7-btn quiz7-btn--cancel">
            Cancel
          </button>
          <button type="button" className="quiz7-btn quiz7-btn--next">
            Next
          </button>
        </div>
      </main>
    </div>
  );
};

export default Quiz7;
