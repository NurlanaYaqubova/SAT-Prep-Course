import React, { useState } from 'react';
import { useNavigate } from "react-router-dom"; // <- Bu əlavə olundu
import "./Question5.scss";
import mathprepLogo from "./mathprep.png";
import natureLogo from "./nature.png";
import questionLogo from "./question.png";
import videoLogo from "./video.png";
import quizLogo from "./quiz.png";

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <h2>
        <img src={mathprepLogo} alt="MathPrep Logo" />
        MathPrep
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
      <a href="#" className="logout">
        <i className="fas fa-right-from-bracket"></i> Logout
      </a>
    </div>
  );
};

const AddSatMathQuestion: React.FC = () => {
  const [isImageSelected, setIsImageSelected] = useState<boolean>(true);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const navigate = useNavigate(); // <- Navigate hook

  const handleOptionChange = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleNextClick = () => {
    navigate("/Questionadd"); // Next düyməsi
  };

  const handleCancelClick = () => {
    navigate("/Question4"); // Cancel düyməsi
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main">
        <h1>Add New SAT Math Question</h1>

        <div className="toggle-buttons">
          <button
            className={isImageSelected ? 'active' : ''}
            onClick={() => setIsImageSelected(true)}
          >
            Image
          </button>
          <button onClick={() => setIsImageSelected(false)}>Text</button>
        </div>

        <div className="question-section">
          <div className="question-image-text">
            <img src={natureLogo} alt="Question Image" />
            <p className="text">
              Lorem ipsum dolor sit amet consectetur. Ut eget gravida mi enim sagittis
              nunc nulla mauris et. Elit consequat enim ultrices praesent. Posuere turpis
              fusce sit blandit dolor scelerisque urna molestie vestibulum. Nec in id
              tellus dui pulvinar elementum quam enim. Varius lobortis turpis in et
              nibh. Proin nisl tincidunt tellus sit mauris. Convallis sit et massa eget
              interdum mollis duis ut. Odio eu sem eu duis interdum ultrices habitant
              lorem massa. Tincidunt eu consectetur aliquam massa et sit neque scelerisque.
            </p>
          </div>

          <div className="options">
            {['a', 'b', 'c', 'd'].map((option) => (
              <label key={option} className="option">
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => handleOptionChange(option)}
                />
                <span className="option-label">{option}. Option Text</span>
                <span className="marked">✓ Marked as Correct</span>
              </label>
            ))}
          </div>
        </div>

        <div className="buttons">
          <button className="cancel" onClick={handleCancelClick}>
            Cancel
          </button>
          <button className="next" onClick={handleNextClick}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSatMathQuestion;
