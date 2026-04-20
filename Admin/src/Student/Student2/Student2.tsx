import React from "react";
import "./Student2.scss"; // SCSS istifadə edirsinizsə, .scss olaraq dəyişin
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocourseLogo from "./Videocourse.png";
import allstudentLogo from "./allstudent.png"; 

const Student2: React.FC = () => {
  return (
    <div className="container">
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep Logo icon" />
          <span>MathPrep</span>
        </div>
        <nav className="nav">
          <ul>
            <li className="nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item active">
             <img src={allstudentLogo} alt="" />
              <span>All Student</span>
            </li>
            <li className="nav-item">
              <img src={videocourseLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <div className="logout">
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>Logout</span>
        </div>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>Assigned Students</h1>
          <div className="search-filter-box">
            <div className="search-box">
              <input type="text" placeholder="Search course" />
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <div className="filter-box">
              <i className="fa-solid fa-filter"></i>
              <span>Filter by:</span>
              <span className="highlight">Five stars</span>
            </div>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Select</th>
                <th>Course Name</th>
                <th>Course Author</th>
                <th>Course Level</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 9 }).map((_, index) => (
                <tr key={index}>
                  <td>
                    <input type="checkbox" className="row-checkbox" />
                  </td>
                  <td>How to Make an Array and its Types in C++</td>
                  <td>Arif kecek</td>
                  <td>
                    <span className={`badge ${index % 3 === 0 ? "easy" : "medium"}`}>
                      {index % 3 === 0 ? "Easy" : "Medium"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="student2-pagination">
          <a href="#">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </a>
          <a className="active" href="#">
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

        <div className="actions">
          <button type="button" className="cancel">Cancel</button>
          <button type="button" className="add">Add access</button>
        </div>
      </main>
    </div>
  );
};

export default Student2;
