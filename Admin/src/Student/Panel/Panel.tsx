import React from 'react';
import './Panel.scss';
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocourseLogo from "./Videocourse.png";
import allstudentLogo from "./allstudent.png"; 

const Panel: React.FC = () => {
  return (
    <div className="panel-container">
      <aside className="panel-sidebar">
        <div className="panel-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          MathPrep
        </div>

        <nav className="panel-nav">
          <ul className="panel-nav-list">
            <li className="panel-nav-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>

            <li className="panel-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>

            <li className="panel-nav-item panel-nav-item--active">
              <img src={allstudentLogo} alt="" />
              <span>All Student</span>
            </li>

            <li className="panel-nav-item">
              <img src={videocourseLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>

        <a href="#" className="panel-logout">
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </a>
      </aside>

      <main className="panel-main">
        <h1 className="panel-title">All Student</h1>

        <table className="panel-student-table">
          <thead>
            <tr>
              <th>№</th>
              <th>Student personal detail</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {[...Array(16)].map((_, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>Əli Məmmədov Tofiq</td>
                <td className="panel-email-cell">
                  <span>alimammadov@gmail.com</span>
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="panel-pagination">
          <a href="#"><i className="fa-solid fa-arrow-left"></i> Previous</a>
          <a href="#" className="active">1</a>
          <a href="#">2</a>
          <span>...</span>
          <a href="#">9</a>
          <a href="#">10</a>
          <a href="#">Next <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </main>
    </div>
  );
};

export default Panel;
