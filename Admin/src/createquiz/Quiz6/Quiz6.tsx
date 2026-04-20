import React from 'react';
import './Quiz6.scss';
import mathprepLogo from './mathprep.png';
import questionLogo from "./questionlogo.png"; 
import quizLogo from "./quizlogo.png"; 
import videoLogo from "./video.png"; 

const Quiz6: React.FC = () => {
  return (
    <div className="quiz6-layout">
      <aside className="quiz6-sidebar">
        <div className="quiz6-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" />
          <span>MathPrep</span>
        </div>
        <nav className="quiz6-navigation">
          <ul>
            <li className="quiz6-navigation-item">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="quiz6-navigation-item quiz6-navigation-item--active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="quiz6-navigation-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="quiz6-navigation-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="quiz6-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </aside>

      <main className="quiz6-main">
        <h1>Create Quiz</h1>
        <p className="quiz6-subtext">
          Add quiz for your existing quiz based on the filters applied.
        </p>

        <div className="quiz6-header">
          <h2>All Quiz</h2>
          <div className="quiz6-search">
            <input type="text" placeholder="Search quiz" />
            <span className="quiz6-search-icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
          </div>
        </div>

        <div className="quiz6-table">
          <table>
            <thead>
              <tr>
                <th className="quiz6-table-select">Select</th>
                <th>Quiz</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 14 }).map((_, idx) => (
                <tr key={idx}>
                  <td>
                    <input
                      type="radio"
                      name="quiz"
                      defaultChecked={idx === 0}
                    />
                  </td>
                  <td>Quadratic Formula Guide</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="quiz6-pagination">
          <button disabled>
            <i className="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button className="active">1</button>
          <button>2</button>
          <span>...</span>
          <button>9</button>
          <button>10</button>
          <button>
            Next <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <button className="quiz6-create-btn">Create Quiz</button>
      </main>
    </div>
  );
};

export default Quiz6;
