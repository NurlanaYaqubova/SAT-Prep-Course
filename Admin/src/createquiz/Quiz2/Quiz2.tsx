import React from "react";
import "./Quiz2.scss";
import mathprepLogo from "./mathprep.png"; 


const Quiz2: React.FC = () => {
  return (
    <div className="quiz2-layout">
      <aside className="quiz2-sidebar">
        <div className="quiz2-logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <h2>MathPrep</h2>
        </div>

        <div className="quiz2-filters">
          <h3>Filters</h3>
          <div className="quiz2-filter-group">
            <label>Bundle lists</label>
          </div>
          <button className="quiz2-create-bundle">
            <i className="fa-solid fa-plus"></i> Create bundle
          </button>
        </div>

        <button className="quiz2-logout">
          <i className="fa-solid fa-right-from-bracket"></i>
          <b>Logout</b>
        </button>
      </aside>

      <main className="quiz2-main">
        <div className="quiz2-top-bar">
          <h1>Create Quiz</h1>
        </div>

        <p className="quiz2-subtext">
          Select questions for your quiz based on the filters applied.
        </p>

        <div className="quiz2-section-heading">
          <h3>Questions</h3>
        </div>

        <div className="quiz2-actions">
          <div className="quiz2-action-buttons">
            <button className="quiz2-chip-button">Select All</button>
            <button className="quiz2-chip-button">Clear All</button>
          </div>

          <div className="quiz2-search-filters">
            <div className="quiz2-search-box">
              <input type="text" placeholder="Search questions" />
              <i className="fas fa-search"></i>
            </div>

            <div className="quiz2-filter-chip">
              <span>
                <i className="fa-solid fa-filter"></i> Filter by:{" "}
                <strong>Last added</strong>
              </span>
            </div>
          </div>
        </div>

        <table className="quiz2-table">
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
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>If 3x + 5 = 14, what is the value of x?</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--easy">
                  Easy
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>What is the area of a circle with a radius of 7?</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--medium">
                  Medium
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Solve for y: 2y - 8 = 10</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--easy">
                  Easy
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Find the slope of the line passing through (1,2) and (3,6).</td>
              <td>
             <button className="quiz2-topic-pill">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--medium">
                  Medium
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>What is the value of 5^3?</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--easy">
                  Easy
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Calculate the volume of a cube with side length 4.</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--medium">
                  Medium
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>If a = 4 and b = -2, what is a + b?</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--easy">
                  Easy
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Determine the circumference of a circle with diameter 10.</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--medium">
                  Medium
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Solve the inequality: 2x + 3 &lt; 9</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--easy">
                  Easy
                </span>
              </td>
            </tr>

            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Find the area of a triangle with base 6 and height 8.</td>
              <td>
                <button className="quiz2-topic-pill">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="quiz2-difficulty quiz2-difficulty--medium">
                  Medium
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="quiz2-pagination">
          <div className="quiz2-pagination-controls">
            <button className="quiz2-page-button quiz2-page-button--plain">
              <i className="fa-solid fa-arrow-left"></i> Previous
            </button>

            <ul className="quiz2-page-list">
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

            <button className="quiz2-page-button quiz2-page-button--plain">
              Next <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          <div className="quiz2-footer-actions">
            <button className="quiz2-footer-button quiz2-footer-button--cancel">
              Cancel
            </button>
            <button className="quiz2-footer-button quiz2-footer-button--primary">
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Quiz2;
