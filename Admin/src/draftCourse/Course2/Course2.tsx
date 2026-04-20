import React from 'react';
import './Course2.scss';
import mathprepLogo from './mathprep.png';
import linkIcon from './link.png';
import olIcon from './ol.png';
import ulIcon from './ul.png';
import textIcon from './text.png';
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";

const Create2: React.FC = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="logo">
            <img src={mathprepLogo} alt="" />
            <span>MathPrep</span>
          </div>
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
            <li className="nav-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <span>All Student</span>
            </li>
            <li className="nav-item active">
              <img src={videocreateLogo} alt="" />
              <span>Create Course</span>
            </li>
          </ul>
        </nav>
        <div className="sidebar-bottom">
          <a href="#" className="logout">
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="main">
        <h1>Continue create course</h1>

        {/* Step Progress */}
        <div className="step-progress-bar">
          <div className="step active">
            <div className="circle">
              <i className="fa-solid fa-check"></i>
            </div>
            <span className="label">General Course details</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Modules</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle"></div>
            <span className="label">Related topics</span>
          </div>
        </div>

        {/* Form */}
        <form className="course-form">
          {/* Course name and Teacher */}
          <div className="row">
            <div className="form-group">
              <label>Course Name</label>
              <input type="text" className="error" defaultValue="SAT" />
              <span className="error-msg">This course name already exist.</span>
            </div>
            <div className="form-group">
              <label>Select Teacher</label>
              <select defaultValue="Anna Stanley">
                <option>Select</option>
                <option>Joe Don</option>
                <option>Anna Stanley</option>
              </select>
            </div>
          </div>

          {/* Course logo, price, visibility */}
          <div className="row">
            <div className="form-group">
              <label>Course logo</label>
              <button type="button" className="upload-btn">
                <i className="fa-solid fa-arrow-up-from-bracket"></i>{' '}
                <b>
                  <u>Click to upload</u>
                </b>
              </button>
            </div>
            <div className="form-group">
              <label>Price</label>
              <input type="text" placeholder="Enter" />
            </div>
            <div className="form-group">
              <label>Select visibility of course</label>
              <select defaultValue="Public">
                <option>Private</option>
                <option>Public</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="form-group full">
            <label>Description</label>
            <div className="rich-text">
              <div className="toolbar">
                Normal{' '}
                <button type="button" title="Bold">
                  <i className="fas fa-bold"></i>
                </button>
                <button type="button" title="Italic">
                  <i className="fas fa-italic"></i>
                </button>
                <button type="button" title="Underline">
                  <i className="fas fa-underline"></i>
                </button>
                <button type="button" title="Link">
                  <img src={linkIcon} alt="" />
                </button>
                <button type="button" title="Ordered List">
                  <img src={olIcon} alt="" />
                </button>
                <button type="button" title="Code">
                  <img src={ulIcon} alt="" />
                </button>
                <button type="button" title="Formula">
                  <img src={textIcon} alt="" />
                </button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="form-group full">
            <label>What You'll Learn</label>
            <div className="rich-text">
              <div className="toolbar">
                Normal{' '}
                <button type="button" title="Bold">
                  <i className="fas fa-bold"></i>
                </button>
                <button type="button" title="Italic">
                  <i className="fas fa-italic"></i>
                </button>
                <button type="button" title="Underline">
                  <i className="fas fa-underline"></i>
                </button>
                <button type="button" title="Link">
                  <img src={linkIcon} alt="" />
                </button>
                <button type="button" title="Ordered List">
                  <img src={olIcon} alt="" />
                </button>
                <button type="button" title="Code">
                  <img src={ulIcon} alt="" />
                </button>
                <button type="button" title="Formula">
                  <img src={textIcon} alt="" />
                </button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* Requirements */}
          <div className="form-group full">
            <label>Requirements</label>
            <div className="rich-text">
              <div className="toolbar">
                Normal{' '}
                <button type="button" title="Bold">
                  <i className="fas fa-bold"></i>
                </button>
                <button type="button" title="Italic">
                  <i className="fas fa-italic"></i>
                </button>
                <button type="button" title="Underline">
                  <i className="fas fa-underline"></i>
                </button>
                <button type="button" title="Link">
                  <img src={linkIcon} alt="" />
                </button>
                <button type="button" title="Ordered List">
                  <img src={olIcon} alt="" />
                </button>
                <button type="button" title="Code">
                  <img src={ulIcon} alt="" />
                </button>
                <button type="button" title="Formula">
                  <img src={textIcon} alt="" />
                </button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* Toggles */}
          <div className="toggles">
            <label className="toggle-container">
              <b>Full-time Access</b>
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
            <label className="toggle-container">
              <b>Certificate</b>
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="cancel">
              Cancel
            </button>
            <button type="submit" className="next">
              Next
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Create2;
