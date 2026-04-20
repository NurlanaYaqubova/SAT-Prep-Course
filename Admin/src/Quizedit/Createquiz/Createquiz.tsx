import React from 'react';
import './Createquiz.scss';
import mathprepLogo from "./mathprep.png"; 
import questionLogo from "./questionlogo.png";
import videoLogo from "./video.png";
import quizLogo from "./quizlogo.png";
import medalLogo from "./medal.png";

const Createquiz: React.FC = () => {
  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <h2>MathPrep</h2>
        </div>
         <nav className="nav">
          <ul>
            <li className="nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item active">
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
        <a href="#" className="logout">
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </a>
      </aside>

      <main className="main-content">
        <div className="header">
          <h2>Quiz</h2>
          <button className="create-btn">
            <i className="fa-solid fa-plus"></i> Create quiz
          </button>
        </div>

        <div className="tabs">
          <button className="tab active"><b>Quiz from Course</b></button>
          <button className="tab"><b>General Quiz</b></button>
        </div>

        <div className="quiz-grid">
          {[...Array(16)].map((_, index) => (
            <div className="quiz-card" key={index}>
              <div className="header-quiz">
                <p className="subject">Mathematics | Algebra</p>
                <i className="fa-solid fa-ellipsis-vertical"></i>
              </div>
              <h3>Linear Functions</h3>
              <p className="description">
                Delve into linear functions and their <br />
                applications. Understand input-output <br />
                relationships, interpret graphs, and <br />
                discover how to model real-world data.
              </p>
              <div className="level">
                <span>
                  <img src={medalLogo} alt="" /> <p> NOVICE Mastery Level</p>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination-container">
          <div className="pagination">
            <button className="prev">
              <i className="fa-solid fa-arrow-left"></i> Previous
            </button>
            <ul className="page-numbers">
              <li><a href="#" className="active">1</a></li>
              <li><a href="#">2</a></li>
              <li><a href="#">...</a></li>
              <li><a href="#">9</a></li>
              <li><a href="#">10</a></li>
            </ul>
            <button className="next">
              Next <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Createquiz;
