import React from "react";
import "./Discussion.scss"; // SCSS istifadə edirsinizsə, .scss olaraq dəyişin
import mathprepLogo from "./mathprep.png";
import courseLogo from "./course.png";

const Discussion: React.FC = () => {
  return (
    <div className="container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo">
            <img src={mathprepLogo} alt="MathPrep Logo" />
            MathPrep
          </div>
        </div>
        <div className="sidebar-content">
          <p className="section-title">Student details</p>
          <p className="student-name">
            <b>Əli Məmmədov Tofiq</b>
          </p>
          <nav className="sidebar-nav">
            <a href="#">Quiz history</a>
            <a href="#">All courses</a>
            <a href="#">Payment History</a>
            <a href="#" className="active">
              Discussions
            </a>
          </nav>
        </div>
        <div className="sidebar-logout">
          <a href="#" className="logout">
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <h1>Discussions</h1>

        {/* Discussion cards */}
        {[
          {
            id: 1,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 2,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 3,
            avatar: {courseLogo},
            title: "Frank Edward",
            message:
              "mentioned you in a comment in SAT Math Module 1",
            blockquote:
              "@brianf have you update this design so we can use it on next meeting?",
            small: "3 hours ago | SAT Math course team",
            hasOptions: true,
          },
          {
            id: 4,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 5,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 6,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 7,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 8,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
          {
            id: 9,
            avatar: {courseLogo},
            title: "SAT Math Module 1",
            message:
              "Hello, I'm having trouble navigating the site and finding the information I need. Can you assist me?",
            date: "Oct 24",
            hasOptions: true,
          },
        ].map(({ id, avatar, title, message, date, blockquote, small, hasOptions }) => (
          <div key={id} className="discussion-card">
            <div className="avatar">
              <img src={courseLogo} alt="User" />
            </div>
            <div className="discussion-content">
              <p>
                <strong>{title}</strong> {message}
              </p>
              {blockquote && <blockquote>{blockquote}</blockquote>}
              {small && <small>{small}</small>}
            </div>
            <div className="right-meta">
              {date && <span className="date">{date}</span>}
              {hasOptions && <i className="fa-solid fa-ellipsis-vertical options-icon"></i>}
            </div>
          </div>
        ))}

        <div className="pagination">
          <a href="#">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </a>
          <a href="#" className="active">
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

export default Discussion;
