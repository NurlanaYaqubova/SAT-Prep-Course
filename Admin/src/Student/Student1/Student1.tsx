import React from "react";
import "./Student1.scss";
import mathprepLogo from "./mathprep.png";

const Student1: React.FC = () => {
  return (
    <div className="student1-container">
      <aside className="student1-sidebar">
        <div className="student1-sidebar-logo">
          <div className="student1-logo">
            <img src={mathprepLogo} alt="MathPrep Logo icon" />
            MathPrep
          </div>
        </div>

        <div className="student1-sidebar-content">
          <p className="student1-section-title">Student details</p>
          <p className="student1-student-name">
            <b>Əli Məmmədov Tofiq</b>
          </p>

          <nav className="student1-sidebar-nav">
            <a href="#" className="active">Quiz history</a>
            <a href="#">All courses</a>
            <a href="#">Payment History</a>
            <a href="#">Discussions</a>
          </nav>
        </div>

        <div className="student1-sidebar-logout">
          <a href="#" className="student1-logout">
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </a>
        </div>
      </aside>

      <main className="student1-main">
        <h1>Quiz history</h1>

        <div className="student1-table-container">
          <table className="student1-table">
            <thead>
              <tr>
                <th>№</th>
                <th>All quiz</th>
                <th>Modules</th>
                <th>Difficulty</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {[...Array(16)].map((_, index) => {
                const num = index + 1;
                const isEasy = [4, 8, 16].includes(num);

                return (
                  <tr key={num}>
                    <td>{num}</td>
                    <td>SAT Math Quiz 1</td>
                    <td>
                      <span className="student1-module">Geometry</span>
                    </td>
                    <td>
                      <span className={`student1-tag ${isEasy ? "easy" : "medium"}`}>
                        {isEasy ? "Easy" : "Medium"}
                      </span>
                    </td>
                    <td>
                      <button className="student1-icon-btn">
                        <i className="fa-solid fa-eye"></i>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="student1-pagination">
          <a href="#" className="disabled">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </a>
          <a href="#" className="active">1</a>
          <a href="#">2</a>
          <span>...</span>
          <a href="#">9</a>
          <a href="#">10</a>
          <a href="#">
            Next <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </main>
    </div>
  );
};

export default Student1;
