import React from "react";
import "./Quizhistory.scss";
import mathprepLogo from "./mathprep.png";

const Quizhistory: React.FC = () => {
  return (
    <div className="quizhistory-container">
      <aside className="quizhistory-sidebar">
        {/* Top: Logo */}
        <div className="quizhistory-sidebar-top">
          <h2 className="quizhistory-logo">
            <span className="quizhistory-logo-icon">
              <img src={mathprepLogo} alt="" />
            </span>
            MathPrep
          </h2>
        </div>

        {/* Middle: Menu items */}
        <div className="quizhistory-sidebar-menu">
          <ul className="quizhistory-menu">
            <li>Reporting</li>
            <li>Personal Data</li>
            <li className="quizhistory-active">Quiz History</li>
            <li>Payment History</li>
            <li>Activity</li>
          </ul>
        </div>

        {/* Bottom: Logout */}
        <div className="quizhistory-sidebar-bottom">
          <a href="#" className="quizhistory-logout">
            <span className="quizhistory-logout-icon">
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </span>
          </a>
        </div>
      </aside>

      <main className="quizhistory-main">
        <div className="quizhistory-header">
          <h1>Quiz History</h1>
        </div>

        <div className="quizhistory-header-actions">
          <div className="quizhistory-search-wrapper">
            <input type="text" className="quizhistory-search" placeholder="Search..." />
            <span className="quizhistory-search-icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
          </div>
          <button className="quizhistory-filter-btn">
            Last 7 Days <i className="fa-solid fa-chevron-down"></i>
          </button>
        </div>

        <div className="quizhistory-table-container">
          <table className="quizhistory-quiz-table">
            <thead>
              <tr>
                <th>ASSESSMENT NAME</th>
                <th>DATE & TIME</th>
                <th>QUESTIONS SOLVED</th>
                <th>SCORE</th>
                <th>TIME SPEND</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  PSAT Adaptive English 04 - NMSQT
                </td>
                <td>25 Aug 2020 8:46 PM</td>
                <td>61 /100</td>
                <td>
                  <span className="quizhistory-score"><b>690</b></span> /800
                </td>
                <td>1hr</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-error">
                    <i className="fa-solid fa-circle-xmark"></i>
                  </span>{" "}
                  D-SAT FL Module T05 (Math-Hard)
                </td>
                <td>27 Aug 2020 3:01 PM</td>
                <td>78 /100</td>
                <td>
                  <span className="quizhistory-score quizhistory-low"><b>13</b></span> /22
                </td>
                <td>35mins</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr className="quizhistory-highlighted">
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  Craft and Structure and Expression of Ideas Drill
                </td>
                <td>27 Aug 2020 11:56 AM</td>
                <td>40 /100</td>
                <td>
                  <span className="quizhistory-score"><b>17</b></span> /23
                </td>
                <td>29 mins 32 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  D-SAT Adaptive English 03
                </td>
                <td>27 Aug 2020 11:02 AM</td>
                <td>96 /100</td>
                <td>
                  <span className="score"><b>720</b></span> /800
                </td>
                <td>1 hrs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  D-SAT FL Module T04 (Math-Hard)
                </td>
                <td>27 Aug 2020 3:08 PM</td>
                <td>60 /100</td>
                <td>
                  <span className="score low">13</span> /22
                </td>
                <td>35 mins</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-error">
                    <i className="fa-solid fa-circle-xmark"></i>
                  </span>{" "}
                  D-SAT FL Module T03 (Math-Hard)
                </td>
                <td>27 Aug 2020 10:26 AM</td>
                <td>35 /100</td>
                <td>
                  <span className="score">17</span> /23
                </td>
                <td>45 mins 39 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  D-SAT Adaptive English 02
                </td>
                <td>27 Aug 2020 8:30 AM</td>
                <td>44 /100</td>
                <td>
                  <span className="score">600</span> /800
                </td>
                <td>10 mins 16 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  English Practice 1-20
                </td>
                <td>27 Aug 2020 11:32 AM</td>
                <td>51 /100</td>
                <td>
                  <span className="score">690</span> /800
                </td>
                <td>31 mins 2 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  D-SAT Adaptive English 01
                </td>
                <td>27 Aug 2020 10:42 AM</td>
                <td>41 /100</td>
                <td>
                  <span className="score low">13</span> /22
                </td>
                <td>15 mins 4 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
                </td>
                <td>26 Aug 2020 11:57 PM</td>
                <td>30 /100</td>
                <td>
                  <span className="score">17</span> /23
                </td>
                <td>6 mins 38 secs</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="quizhistory-status quizhistory-success">
                    <i className="fa-solid fa-circle-check"></i>
                  </span>{" "}
                  PSAT Adaptive English 04 - NMSQT
                </td>
                <td>25 Aug 2020 8:46 PM</td>
                <td>61 /100</td>
                <td>
                  <span className="score">690</span> /800
                </td>
                <td>1hr</td>
                <td>
                  <button className="quizhistory-more-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="quizhistory-pagination">
          <a href="#">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </a>
          <a className="quizhistory-active" href="#">
            1
          </a>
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

export default Quizhistory;
