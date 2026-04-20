import React, { useState } from 'react';
import './Select4.scss'; 
import mathprepLogo from "./mathprep.png";
import linkLogo from "./link.png";
import olLogo from "./ol.png";
import ulLogo from "./ul.png";
import textLogo from "./text.png";
import questionLogo from "./questionlogo.png"; 
import quizcreateLogo from "./quizcreate.png"; 
import videocreateLogo from "./Videocreate.png";
import penLogo from "./pen.png";
import moduleLogo from "./module.png";

const Select4: React.FC = () => {
  const [courseName, setCourseName] = useState('');
  const [teacher, setTeacher] = useState('Anna Stanley');
  const [price, setPrice] = useState('');
  const [visibility, setVisibility] = useState('Public');
  const [fullTimeAccess, setFullTimeAccess] = useState(false);
  const [certificate, setCertificate] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      courseName,
      teacher,
      price,
      visibility,
      fullTimeAccess,
      certificate,
    });
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="logo">
            <img src={mathprepLogo} alt="Logo" />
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
        <h1>Edit Course Material</h1>
        <h1>Course Details</h1>

        <form className="course-form" onSubmit={handleSubmit}>
          {/* Course name and Teacher */}
          <div className="row">
            <div className="form-group">
              <label>Course Name</label>
              <input
                type="text"
                placeholder="Enter name"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Select Teacher</label>
              <select value={teacher} onChange={(e) => setTeacher(e.target.value)}>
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
              <button className="upload-btn" type="button">
                <i className="fa-solid fa-arrow-up-from-bracket"></i> <b><u>Click to upload</u></b>
              </button>
            </div>
            <div className="form-group">
              <label>Price</label>
              <input
                type="text"
                placeholder="Enter"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Select visibility of course</label>
              <select value={visibility} onChange={(e) => setVisibility(e.target.value)}>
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
                Normal 
                <button title="Bold"><i className="fas fa-bold"></i></button>
                <button title="Italic"><i className="fas fa-italic"></i></button>
                <button title="Underline"><i className="fas fa-underline"></i></button>
                <button title="Link"><img src={linkLogo} alt="Link" /></button>
                <button title="Ordered List"><img src={olLogo} alt="Ordered List" /></button>
                <button title="Code"><img src={ulLogo} alt="Code" /></button>
                <button title="Formula"><img src={textLogo} alt="Formula" /></button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="form-group full">
            <label>What You'll Learn</label>
            <div className="rich-text">
              <div className="toolbar">
                Normal 
                <button title="Bold"><i className="fas fa-bold"></i></button>
                <button title="Italic"><i className="fas fa-italic"></i></button>
                <button title="Underline"><i className="fas fa-underline"></i></button>
                <button title="Link"><img src={textLogo} alt="Link" /></button>
                <button title="Ordered List"><img src={olLogo} alt="Ordered List" /></button>
                <button title="Code"><img src={ulLogo} alt="Code" /></button>
                <button title="Formula"><img src={textLogo} alt="Formula" /></button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* Requirements */}
          <div className="form-group full">
            <label>Requirements</label>
            <div className="rich-text">
              <div className="toolbar">
                Normal 
                <button title="Bold"><i className="fas fa-bold"></i></button>
                <button title="Italic"><i className="fas fa-italic"></i></button>
                <button title="Underline"><i className="fas fa-underline"></i></button>
                <button title="Link"><img src={textLogo} alt="Link" /></button>
                <button title="Ordered List"><img src={olLogo} alt="Ordered List" /></button>
                <button title="Code"><img src={ulLogo} alt="Code" /></button>
                <button title="Formula"><img src={textLogo} alt="Formula" /></button>
              </div>
              <textarea placeholder="Write something"></textarea>
            </div>
          </div>

          {/* Toggles */}
          <div className="toggles">
            <label className="toggle-container">
              <b>Full-time Access</b>
              <input
                type="checkbox"
                checked={fullTimeAccess}
                onChange={() => setFullTimeAccess(!fullTimeAccess)}
              />
              <span className="slider"></span>
            </label>
            <label className="toggle-container">
              <b>Certificate</b>
              <input
                type="checkbox"
                checked={certificate}
                onChange={() => setCertificate(!certificate)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </form>

        {/* ======================= */}
        {/* MODULE LIST (yeni eklenen kısım) */}
        {/* ======================= */}
        <section className="module-list">
          <h2>Module List</h2>

          <div className="module-item">
            <div>
              <strong>Module 1</strong>
              <p>Algebra Fundamentals</p>
            </div>
            <div className="icons">
              <img src={moduleLogo} alt="" />
              <img src={penLogo} alt="" />
            </div>
          </div>

          <div className="module-item">
            <div>
              <strong>Module 2</strong>
              <p>Geometry Essentials</p>
            </div>
            <div className="icons">
              <img src={moduleLogo} alt="" />
              <img src={penLogo} alt="" />
            </div>
          </div>

          <div className="module-item">
            <div>
              <strong>Module 3</strong>
              <p>Data Analysis Techniques</p>
            </div>
            <div className="icons">
              <img src={moduleLogo} alt="" />
              <img src={penLogo} alt="" />
            </div>
          </div>

          <div className="module-item">
            <div>
              <strong>Module 4</strong>
              <p>Advanced Problem Solving</p>
            </div>
            <div className="icons">
              <img src={moduleLogo} alt="" />
              <img src={penLogo} alt="" />
            </div>
          </div>

          <div className="module-item">
            <div>
              <strong>Module 5</strong>
              <p>Practice Exams</p>
            </div>
            <div className="icons">
             <img src={moduleLogo} alt="" />
              <img src={penLogo} alt="" />
            </div>
          </div>

          <div className="module-actions">
            <button className="cancel-btn">Cancel</button>
            <button className="save-btn">Save</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Select4;
