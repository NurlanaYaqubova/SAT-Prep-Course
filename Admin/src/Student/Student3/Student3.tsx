import React from "react";
import "./Student3.scss";
import mathprepLogo from "./mathprep.png";
import avatarLogo from "./avatar.png";
import dateLogo from "./date.png";

const Student3: React.FC = () => {
  return (
    <div className="student3-container">
      {/* SIDEBAR */}
      <aside className="student3-sidebar">
        <div className="student3-sidebar-logo">
          <div className="student3-logo">
            <img src={mathprepLogo} alt="MathPrep Logo icon" />
            MathPrep
          </div>
        </div>

        <div className="student3-sidebar-content">
          <p className="student3-section-title">Student details</p>
          <p className="student3-student-name">
            <b>Əli Məmmədov Tofiq</b>
          </p>

          <nav className="student3-sidebar-nav">
            <a href="#">Quiz history</a>
            <a href="#" className="active">All courses</a>
            <a href="#">Payment History</a>
            <a href="#">Discussions</a>
          </nav>
        </div>

        <div className="student3-sidebar-logout">
          <a href="#" className="student3-logout">
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="student3-main">
        <h1>All courses</h1>

        {/* STUDENT INFO BOX */}
        <div className="student3-student-box">
          <div className="student3-student-left">
            <div className="student3-avatar">
              <img src={avatarLogo} alt="Student avatar" />
            </div>

            <div className="student3-info">
              <strong>Əli Məmmədov Tofiq</strong>
              <span className="student3-license">Licensed</span>
              <p>alimammadov@gmail.com</p>

              <div className="student3-stats">
                <span>
                  Total Classes: <b>245</b>
                </span>
                <span className="green">
                  Present: <b style={{color:"#14AE5C"}}>225</b>
                </span>
                <span className="red">
                  Absent: <b style={{color:"#F93333"}}>25</b>
                </span>
              </div>
            </div>
          </div>

          <div className="student3-student-right">
            <div className="student3-circle-box green">
              <span>400</span>
              <p>Not Started</p>
            </div>

            <div className="student3-circle-box red">
              <span>100</span>
              <p>Incomplete</p>
            </div>

            <div className="student3-circle-box purple">
              <span>33</span>
              <p>Finished</p>
            </div>
          </div>
        </div>

        {/* COURSES GRID */}
        <div className="student3-courses-grid">
          {[...Array(16)].map((_, index) => {
            const isPresent = index % 2 === 1;

            return (
              <div className="student3-course-card" key={index}>
                <h4>
                  How to Make an Array and <br />
                  it’s Types in C++
                </h4>

                <div>
                  <p className="student3-batch">Batch 3CO - JVY</p>
                </div>

                <p className="student3-date">
                  <img src={dateLogo} alt="" /> 03 Jan 2023
                </p>

                <p
                  className={`student3-status ${
                    isPresent ? "present" : "absent"
                  }`}
                >
                  Status : {isPresent ? "Present" : "Absent"}
                </p>
              </div>
            );
          })}
        </div>

        {/* PAGINATION */}
        <div className="student3-pagination">
          <a href="#">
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

export default Student3;
