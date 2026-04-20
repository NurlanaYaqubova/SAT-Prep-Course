import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Question4.scss";

import mathprepLogo from "./mathprep.png";
import natureLogo from "./nature.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Question4: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("image");

  const [options, setOptions] = useState([
    { label: "A", id: 1 },
    { label: "B", id: 2 },
    { label: "C", id: 3 },
    { label: "D", id: 4 },
  ]);

  /* TAB */
  const handleTabToggle = (tab: string) => {
    setActiveTab(tab);
  };

  /* OPTION ƏLAVƏ ET (A, B, C, D → E, F, G...) */
  const addOption = () => {
    const existingCodes = options.map((o) =>
      o.label.charCodeAt(0)
    );

    const nextCharCode =
      existingCodes.length > 0
        ? Math.max(...existingCodes) + 1
        : 65; // A

    const newOption = {
      label: String.fromCharCode(nextCharCode),
      id: Date.now(),
    };

    setOptions([...options, newOption]);
  };

  /* OPTION SİL (SETİR TAM SİLİNİR) */
  const removeOption = (id: number) => {
    setOptions((prev) =>
      prev.filter((option) => option.id !== id)
    );
  };

  const handleNextClick = () => {
    navigate("/Question5");
  };

  const handleCancelClick = () => {
    navigate("/Question3");
  };

  return (
    <div className="ques4-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>
          <img src={mathprepLogo} alt="Logo" /> MathPrep
        </h2>

        <nav className="nav">
          <ul>
            <li className="nav-item active">
              <img src={questionLogo} alt="" />
              <span>Questions</span>
            </li>
            <li className="nav-item">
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

        <button className="logout">
          <i className="fas fa-right-from-bracket"></i><b>Logout</b>
        </button>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>Add New SAT Math Question</h1>

        {/* IMAGE / TEXT TOGGLE */}
        <div className="toggle-buttons">
          <button
            className={activeTab === "image" ? "active" : ""}
            onClick={() => handleTabToggle("image")}
          >
            Image
          </button>
          <button
            className={activeTab === "text" ? "active" : ""}
            onClick={() => handleTabToggle("text")}
          >
            Text
          </button>
        </div>

        {/* QUESTION */}
        <div className="question-section">
          <div className="question-image-text">
            <img src={natureLogo} alt="Question" />
            <p className="text">
              Lorem ipsum dolor sit amet consectetur. Ut eget gravida
               mi enim sagittis nunc nulla mauris et. Elit consequat
                enim ultrices praesent. Posuere turpis fusce sit blandit
                 dolor scelerisque urna molestie vestibulum. Nec in id
                  tellus dui pulvinar elementum quam enim. Varius lobortis
                   turpis in et nibh. Proin nisl tincidunt tellus sit mauris. 
                   Convallis sit et massa eget interdum mollis duis ut. Odio
                    eu sem eu duis interdum ultrices habitant lorem massa.
                     Tincidunt eu consectetur aliquam massa et sit neque scelerisque.
            </p>
          </div>

          {/* OPTIONS */}
          <div className="options">
            {options.map((option) => (
              <label className="option" key={option.id}>
                <input type="radio" name="option" />

                <span className="option-label">
                  {option.label}
                </span>

                <span
                  className="marked"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeOption(option.id);
                  }}
                >
                  <i className="fa-solid fa-trash"></i>
                </span>
              </label>
            ))}

            {/* ADD OPTION */}
            <label className="option">
              <button type="button" onClick={addOption}>
                <i className="fa-solid fa-plus"></i> Add Option
              </button>
            </label>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="buttons">
          <button
            className="cancel"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
          <button
            className="next"
            onClick={handleNextClick}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Question4;
