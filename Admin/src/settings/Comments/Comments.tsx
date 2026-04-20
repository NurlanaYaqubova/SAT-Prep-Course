import React from "react";
import "./Comments.scss";
import mathprepLogo from "./mathprep.png";
import maleLogo from "./male.png";

const Comments: React.FC = () => {
  return (
    <div className="comments-container">
      <aside className="comments-sidebar">
        <div className="comments-sidebar-top">
          <h2 className="comments-logo">
            <span className="comments-logo-icon">
              <img src={mathprepLogo} alt="MathPrep logo" />
            </span>
            MathPrep
          </h2>
        </div>

        <div className="comments-sidebar-menu">
          <ul className="comments-menu">
            <li>Reporting</li>
            <li>Personal Data</li>
            <li>Quiz History</li>
            <li>Payment History</li>
            <li className="comments-active">Activity</li>
          </ul>
        </div>

        <div className="comments-sidebar-bottom">
          <a href="#" className="comments-logout">
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Logout</span>
          </a>
        </div>
      </aside>

      <main className="comments-main">
        <div className="comments-header">
          <h1>Payment History</h1>
        </div>

        <div className="comments-tabs">
          <button className="comments-tab comments-tab-active">Comments</button>
          <button className="comments-tab">Notes</button>
        </div>

        <div className="comments-list">
          <div className="comments-card">
            <div className="comments-card-header">
              <span className="comments-rating">Rating:</span>
              <span className="comments-stars">★★★★☆</span>
              <button className="comments-menu-btn">⋯</button>
            </div>

            <div className="comments-course">
              <p>Course Name:</p>
              <span> Beginners Guide to Design</span>
            </div>

            <div className="comments-user">
              <img src={maleLogo} alt="User" />
              <span className="comments-username">Chris Walter</span>
              <span className="comments-date">3 days ago</span>
            </div>

            <p className="comments-text">
              I was initially apprehensive, having no prior design experience. But the instructor, 
              John Doe, did an amazing job of breaking down complex c...
            </p>
          </div>
          <div className="comments-card">
            <div className="comments-card-header">
              <span className="comments-rating">Rating:</span>
              <span className="comments-stars">★★★★☆</span>
              <button className="comments-menu-btn">⋯</button>
            </div>

            <div className="comments-course">
             <p>Course Name:</p>
              <span> Beginners Guide to Design</span>
            </div>

            <div className="comments-user">
              <img src={maleLogo} alt="User" />
              <span className="comments-username">Chris Walter</span>
              <span className="comments-date">3 days ago</span>
            </div>

            <p className="comments-text">
              I was initially apprehensive, having no prior design experience...
            </p>
          </div>
          <div className="comments-card">
            <div className="comments-card-header">
              <span className="comments-rating">Rating:</span>
              <span className="comments-stars">★★★★☆</span>
              <button className="comments-menu-btn">⋯</button>
            </div>

            <div className="comments-course">
              <p>Course Name:</p>
              <span> Beginners Guide to Design</span>
            </div>

            <div className="comments-user">
              <img src={maleLogo} alt="User" />
              <span className="comments-username">Chris Walter</span>
              <span className="comments-date">3 days ago</span>
            </div>

            <p className="comments-text">
              I was initially apprehensive, having no prior design experience...
            </p>
          </div>
          <div className="comments-card">
            <div className="comments-card-header">
              <span className="comments-rating">Rating:</span>
              <span className="comments-stars">★★★★☆</span>
              <button className="comments-menu-btn">⋯</button>
            </div>

            <div className="comments-course">
             <p>Course Name:</p>
              <span> Beginners Guide to Design</span>
            </div>

            <div className="comments-user">
              <img src={maleLogo} alt="User" />
              <span className="comments-username">Chris Walter</span>
              <span className="comments-date">3 days ago</span>
            </div>

            <p className="comments-text">
              I was initially apprehensive, having no prior design experience...
            </p>
          </div>
          <div className="comments-card">
            <div className="comments-card-header">
              <span className="comments-rating">Rating:</span>
              <span className="comments-stars">★★★★☆</span>
              <button className="comments-menu-btn">⋯</button>
            </div>

            <div className="comments-course">
              <p>Course Name:</p>
              <span> Beginners Guide to Design</span>
            </div>

            <div className="comments-user">
              <img src={maleLogo} alt="User" />
              <span className="comments-username">Chris Walter</span>
              <span className="comments-date">3 days ago</span>
            </div>

            <p className="comments-text">
              I was initially apprehensive, having no prior design experience...
            </p>
          </div>
        </div>
        <div className="comments-pagination"> 
          <button className="prev" disabled> <i className="fa-solid fa-arrow-left"></i> Previous </button>
           <button className="page active">1</button> 
           <button className="page">2</button> <span>...</span> 
           <button className="page">9</button> 
           <button className="page">10</button> 
           <button className="next">Next <i className="fa-solid fa-arrow-right"></i></button> 
           </div>
      </main>
    </div>
  );
};

export default Comments;

