import React from "react";
import "./End.scss";

interface ConfirmDeleteModalProps {
  quizName?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
}

const End: React.FC<ConfirmDeleteModalProps> = ({
  quizName = "SAT Math Quiz 1",
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="modal-end">
      <h2 className="modal-title">Confirm Question Deletion</h2>
      <p className="modal-text">
        Are you sure you want to permanently delete this{" "}
        <strong>SAT Math <br /></strong> question? This action cannot be undone.
      </p>

      <div className="quiz-details">
        <p className="quiz-title">Quiz Details</p>
        <div className="quiz-info">{quizName}</div>
      </div>

      <div className="modal-buttons">
        <button className="btn cancel" onClick={onCancel}>Cancel</button>
        <button className="btn confirm" onClick={onConfirm}>Confirm Delete</button>
      </div>
    </div>
  );
};

export default End;
