import React from "react";
import "./Existing.scss";
import mathprepLogo from "./mathprep.png";
import commentLogo from "./comment.png";
import userLogo from "./user.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png"; 

const Existing: React.FC = () => {
  return (
    <div className="existing-container">
      {/* Sidebar */}
      <aside className="existing-sidebar">
        <div className="existing-logo">
          <img src={mathprepLogo} alt="MathPrep logo" /> MathPrep
        </div>
      <nav className="existing-nav">
          <ul>
            <li className="existing-nav-item">
             <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="existing-nav-item">
              <img src={quizcreateLogo} alt="" />
              <span>Quiz</span>
            </li>
            <li className="existing-nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="existing-nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <button className="logout">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="existing-main-content">
        <div className="existing-header">
          <h1>Create Course</h1>
          <button className="create-btn">
            <i className="fa-solid fa-plus"></i> Create course
          </button>
        </div>

        {/* Tabs */}
        <div className="existing-tabs">
          <button className="tab active">Create course</button>
          <button className="tab">Add to Existing Course</button>
        </div>

        {/* Course Grid */}
        <div className="existing-course-grid">
          {[
            { title: "English for SAT", modules: 5, instructor: "Prashant Kumar Singh" },
            { title: "Math Mastery", modules: 6, instructor: "Anna Smith" },
            { title: "Physics Fundamentals", modules: 4, instructor: "John Doe" },
            { title: "Chemistry Basics", modules: 7, instructor: "Dr. Brown" },
            { title: "History Insights", modules: 3, instructor: "Lisa Wong" },
            { title: "Biology Advance", modules: 5, instructor: "Sam Patel" },
            { title: "World Geography", modules: 6, instructor: "Emma Davis" },
            { title: "Computer Science", modules: 8, instructor: "Mark Lee" },
            { title: "Economics", modules: 4, instructor: "Olivia Chen" },
            { title: "Statistics", modules: 5, instructor: "Robert Kim" },
            { title: "Business Studies", modules: 5, instructor: "Nancy Drew" },
            { title: "Marketing 101", modules: 6, instructor: "George Bell" },
            { title: "Creative Writing", modules: 4, instructor: "Alice Morgan" },
            { title: "Graphic Design", modules: 5, instructor: "Kevin Clark" },
            { title: "Philosophy", modules: 3, instructor: "Dr. Sofia Cruz" },
            { title: "Psychology", modules: 7, instructor: "Michael Green" },
          ].map((course, index) => (
            <div key={index} className="existing-course-card">
              <div className="card-top">
                <h3>{course.title}</h3>
                <button className="menu-btn">
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </button>
              </div>
              <div className="course-info">
                <p>Course overview</p>
                <span>
                  <img src={commentLogo} alt="modules icon" /> {course.modules} Modules
                </span>
              </div>
              <div className="instructor">
                <img src={userLogo} alt="Instructor" /> {course.instructor}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="existing-pagination">
          <button className="page-btn">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </button>
          <div className="pages">
            <button className="page active">1</button>
            <button className="page">2</button>
            <span>...</span>
            <button className="page">10</button>
          </div>
          <button className="page-btn">
            Next <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Existing;
