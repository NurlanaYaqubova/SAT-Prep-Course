import React from "react";
import "./Quizdelete.scss"; // SCSS faylını ayrıca yaratmalısan
const  Quizdelete: React.FC = () => {
  return (
    <div className="modal-delete">
      <div className="modal-content">
        <h2>Confirm deletion</h2>
        <p>
          Are you sure you want to permanently delete selected <strong>4 question</strong>?
        </p>
        <ul className="question-list">
          <li>SAT Math Quiz 1</li>
          <li>SAT Math Quiz 1</li>
          <li>SAT Math Quiz 1</li>
          <li>SAT Math Quiz 1</li>
        </ul>
        <div className="buttons">
          <button className="btn cancel">Cancel</button>
          <button className="btn confirm">Confirm deletion</button>
        </div>
      </div>
    </div>
  );
};

export default Quizdelete;

