import React from "react";
import mathprepLogo from "./mathprep.png";
import "./Editquiz.scss";

const Editquiz: React.FC = () => {
  return (
    <div className="editquiz-container">
      {/* Sidebar */}
      <aside className="editquiz-sidebar">
        <div className="editquiz-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <h2>MathPrep</h2>
        </div>

        <div className="editquiz-filters">
          <h3>Filters</h3>

          <label className="editquiz-custom-select-wrapper">
            <b>Module name</b>
            <div className="editquiz-custom-select">
              <select>
                <option selected disabled>
                  Select Module
                </option>
              </select>
              <span className="editquiz-custom-arrow">
                <i className="fas fa-chevron-up"></i>
                <i className="fas fa-chevron-down"></i>
              </span>
            </div>
          </label>

          <label className="editquiz-custom-select-wrapper">
            <b>Quiz name</b>
            <div className="editquiz-custom-select">
              <select>
                <option selected disabled>
                  Select Quiz
                </option>
              </select>
              <span className="editquiz-custom-arrow">
                <i className="fas fa-chevron-up"></i>
                <i className="fas fa-chevron-down"></i>
              </span>
            </div>
          </label>

          <button className="editquiz-apply-btn">Apply Filters</button>
        </div>

        <a href="#" className="editquiz-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main */}
      <main className="editquiz-main-content">
        <div className="editquiz-top-bar">
          <h1>Quiz</h1>
        </div>

        <div className="editquiz-search-container">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            className="editquiz-search-input"
            placeholder="Search quiz name"
          />
        </div>

        <table className="editquiz-questions-table">
          <thead>
            <tr>
              <th>Select</th>
              <th>List of Quiz</th>
              <th>Module</th>
              <th>Difficulty</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[...Array(10)].map((_, i) => (
              <tr key={i}>
                <td className="editquiz-select">
                  <input type="checkbox" />
                </td>
                <td>SAT Math Quiz {1}</td>
                <td>
                  <button className="editquiz-apply-btn1">
                    <strong>{i % 2 === 0 ? "Algebra" : "Geometry"}</strong>
                  </button>
                </td>
                <td>
                  <span
                    className={`editquiz-badge ${
                      i % 2 === 0 ? "easy" : "medium"
                    }`}
                  >
                    {i % 2 === 0 ? "Easy" : "Medium"}
                  </span>
                </td>
                <td className="editquiz-icons">
                  <i className="fa-solid fa-trash"></i>
                  <i className="fa-solid fa-pen-to-square"></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="editquiz-footer-note">10 questions selected</div>
        <div className="editquiz-pagination">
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

export default Editquiz;
