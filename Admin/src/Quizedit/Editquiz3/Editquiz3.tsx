import React from "react"; 
import "./Editquiz3.scss"; 
import mathprepLogo from "./mathprep.png";
import questionLogo from "./questionlogo.png";
import videoLogo from "./video.png";
import quizLogo from "./quizlogo.png";

const Editquiz3: React.FC = () => {
  return (
    <div className="editquiz3-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <img src={mathprepLogo} alt="MathPrep" />
          <h2>MathPrep</h2>
        </div>
         <nav className="nav">
          <ul>
            <li className="nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item active">
              <img src={quizLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item">
              <img src={videoLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <a href="#" className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </a>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <div className="top-bar">
          <h1>Quiz</h1>
        </div>
        <div className="search-container">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            className="search-input"
            placeholder="Search quiz name"
          />
        </div>

        <table className="questions-table">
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
            {/* Burada əslində dinamik map istifadə etmək daha yaxşıdır */}
            <tr>
              <td className="select1">
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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

            {/* Eyni sətirlər burda təkrarlanır... */}
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td className="select1">
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td className="select1">
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td className="select1">
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
            {/* Digər sətirlər... */}
            {/* İstəsən burada array map ilə daha dinamik düzəltmək olar */}
                     <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td className="select1">
                <input type="checkbox" />
              </td>
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
              <td>SAT Math Quiz 1</td>
              <td>
                <button className="apply-btn1">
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
          </tbody>
        </table>

        <div className="footer-note">10 questions selected</div>
        <div className="pagination-container">
          <div className="pagination">
            <button className="prev">
              <i className="fa-solid fa-arrow-left"></i> Previous
            </button>
            <ul className="page-numbers">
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
            <button className="next">
              Next <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Editquiz3;
