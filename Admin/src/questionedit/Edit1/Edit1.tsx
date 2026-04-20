import React from "react";
import mathprepLogo from "./mathprep.png"; 
import "./Edit1.scss"; 
const Edit1: React.FC = () => {
  return (
    <div className="edit1 container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep icon" />
          <h2>MathPrep</h2>
        </div>

        <div className="filters">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Chapter Association</label>
            <label className="radio-box">
              <input type="radio" name="chapter" checked />
              <span>General Question</span>
            </label>
            <label className="radio-box">
              <input type="radio" name="chapter" />
              <span>Associate with Chapter</span>
            </label>
          </div>

          <div className="filter-group">
            <label htmlFor="course">Course</label>
            <div className="custom-select">
              <select id="course">
                <option>Select Course</option>
              </select>
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="module">Module</label>
            <div className="custom-select">
              <select id="module">
                <option>Select Module</option>
              </select>
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="keywords">Keywords</label>
            <input type="text" id="keywords" placeholder="Enter Keywords" />
          </div>

          <button type="button" className="apply-btn">Apply Filters</button>
        </div>

        <a href="#" className="logout">
          <i className="fas fa-sign-out-alt"></i> 
          Logout</a>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <div className="top-bar">
          <h1>All questions</h1>
        </div>
        <div className="search-container">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" className="search-input" placeholder="Search questions" />
        </div>

        <div className="tags">
          <button type="button">Topic</button>
          <button type="button">Difficulty</button>
          <button type="button">Question Type</button>
          <button type="button">Source</button>
        </div>

        <div className="actions">
          <button type="button">Select All</button>
          <button type="button">Clear All</button>
        </div>

        <table className="questions-table">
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
                <button type="button" className="apply-btn1">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="badge easy">Easy</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>What is the area of a circle with a radius of 7?</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="badge medium">Medium</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Solve for y: 2y - 8 = 10</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="badge easy">Easy</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Find the slope of the line passing through (1,2) and (3,6).</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="badge medium">Medium</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>What is the value of 5^3?</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="badge easy">Easy</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Calculate the volume of a cube with side length 4.</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="badge medium">Medium</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>If a = 4 and b = -2, what is a + b?</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="badge easy">Easy</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Determine the circumference of a circle with diameter 10.</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="badge medium">Medium</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Solve the inequality: 2x + 3 &lt; 9</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Algebra</strong>
                </button>
              </td>
              <td>
                <span className="badge easy">Easy</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>Find the area of a triangle with base 6 and height 8.</td>
              <td>
                <button type="button" className="apply-btn1">
                  <strong>Geometry</strong>
                </button>
              </td>
              <td>
                <span className="badge medium">Medium</span>
              </td>
              <td className="icons">
                <i className="fa-solid fa-trash"></i>
                <i className="fa-solid fa-pen-to-square"></i>
              </td>
            </tr>
            {/* Add more rows as needed */}
          </tbody>
        </table>

        <div className="footer-note">10 questions selected</div>
      </main>
    </div>
  );
};

export default Edit1;
