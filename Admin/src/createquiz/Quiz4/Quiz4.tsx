import React from "react";
import "./Quiz4.scss";
import mathprepLogo from "./mathprep.png"; 

const Quiz4: React.FC = () => {
  return (
    <div className="quiz4-layout">
      <aside className="quiz4-sidebar">
        <div className="quiz4-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <h2>MathPrep</h2>
        </div>

        <div className="quiz4-filters">
          <h3>Filters</h3>
          <div className="quiz4-filter-group">
            <label>Bundle lists</label>
            <div className="quiz4-bundle-selector">
              <label htmlFor="bundle">Select Bundle</label>
              <hr />
              <select id="bundle">
                <option>Batch 3CO - JVY</option>
              </select>
              <a href="#" className="quiz4-add-new">
                <i className="fa-solid fa-plus"></i> Add new
              </a>
            </div>
          </div>
          <button className="quiz4-create-bundle">
            <i className="fa-solid fa-plus"></i> Create bundle
          </button>
        </div>

        <button className="quiz4-logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </aside>

      <main className="quiz4-main">
        <div className="quiz4-top-bar">
          <h1>Create Quiz</h1>
        </div>

        <p className="quiz4-subtext">
          Select questions for your quiz based on the filters applied.
        </p>

        <div className="quiz4-section-heading">
          <h3>Questions</h3>
        </div>

        <div className="quiz4-actions">
          <div className="quiz4-action-buttons">
            <button className="quiz4-chip-button">Select All</button>
            <button className="quiz4-chip-button">Clear All</button>
          </div>

          <div className="quiz4-search-filters">
            <div className="quiz4-search-box">
              <input type="text" placeholder="Search questions" />
              <i className="fas fa-search"></i>
            </div>

            <div className="quiz4-filter-chip">
              <span>
                <i className="fa-solid fa-filter"></i> Filter by:{" "}
                <strong>Last added</strong>
              </span>
            </div>
          </div>
        </div>

        <table className="quiz4-table">
          <thead>
            <tr>
              <th>Select</th>
              <th>Question</th>
              <th>Topic</th>
              <th>Difficulty</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                question: "If 3x + 5 = 14, what is the value of x?",
                topic: "Algebra",
                difficulty: "easy",
              },
              {
                question: "What is the area of a circle with a radius of 7?",
                topic: "Geometry",
                difficulty: "medium",
              },
              {
                question: "Solve for y: 2y - 8 = 10",
                topic: "Algebra",
                difficulty: "easy",
              },
              {
                question:
                  "Find the slope of the line passing through (1,2) and (3,6).",
                topic: "Geometry",
                difficulty: "medium",
              },
              {
                question: "What is the value of 5^3?",
                topic: "Algebra",
                difficulty: "easy",
              },
              {
                question: "Calculate the volume of a cube with side length 4.",
                topic: "Geometry",
                difficulty: "medium",
              },
              {
                question: "If a = 4 and b = -2, what is a + b?",
                topic: "Algebra",
                difficulty: "easy",
              },
              {
                question:
                  "Determine the circumference of a circle with diameter 10.",
                topic: "Geometry",
                difficulty: "medium",
              },
              {
                question: "Solve the inequality: 2x + 3 < 9",
                topic: "Algebra",
                difficulty: "easy",
              },
              {
                question: "Find the area of a triangle with base 6 and height 8.",
                topic: "Geometry",
                difficulty: "medium",
              },
            ].map((item, index) => (
              <tr key={index}>
                <td>
                  <input type="checkbox" />
                </td>
                <td>{item.question}</td>
              <td>
                <button className="quiz4-topic-pill">
                  <strong>{item.topic}</strong>
                </button>
              </td>
              <td>
                <span className={`quiz4-difficulty quiz4-difficulty--${item.difficulty}`}>
                  {item.difficulty === "easy" ? "Easy" : "Medium"}
                </span>
              </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="quiz4-pagination">
          <div className="quiz4-pagination-controls">
            <button className="quiz4-page-button quiz4-page-button--plain">
              <i className="fa-solid fa-arrow-left"></i> Previous
            </button>
            <ul className="quiz4-page-list">
              <li>
                <a href="#" className="active">
                  1
                </a>
              </li>
              <li>
                <a href="#">2</a>
              </li>
              <li>
                <a href="#">...</a>
              </li>
              <li>
                <a href="#">9</a>
              </li>
              <li>
                <a href="#">10</a>
              </li>
            </ul>
            <button className="quiz4-page-button quiz4-page-button--plain">
              Next <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          <div className="quiz4-footer-actions">
            <button className="quiz4-footer-button quiz4-footer-button--cancel">
              Cancel
            </button>
            <button className="quiz4-footer-button quiz4-footer-button--primary">
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Quiz4;
