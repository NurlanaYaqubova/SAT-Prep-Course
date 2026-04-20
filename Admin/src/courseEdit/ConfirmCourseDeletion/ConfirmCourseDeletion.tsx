import React from "react";
import "./ConfirmCourseDeletion.scss";
import commentLogo from "./comment.png";
import clockLogo from "./clock.png";
import userLogo from "./user.png";

const ConfirmCourseDeletion: React.FC = () => {
  return (
    <div className="container-deletion">
      <h1>Confirm Course Deletion</h1>
      <p className="subtitle">
        Are you sure you want to permanently delete this SAT Math Course?
        <br />
        This action cannot be undone.
      </p>

      <div className="details-section">
        <h2>Course Details</h2>

        <div className="details-row">
          <div className="column">
            <span className="label">Course name</span>
            <div className="value">English for SAT</div>
          </div>

          <div className="column">
            <span className="label">Course detail</span>
            <div className="icons">
              <span>
                <img src={userLogo} alt="user" /> Period: 3month
              </span>
              <span>
                <img src={commentLogo} alt="comment" /> 5 Modul
              </span>
              <span>
                <img src={clockLogo} alt="clock" /> 1h 30m
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="actions">
        <button className="cancel-btn">Cancel</button>
        <button className="delete-btn">Confirm Delete</button>
      </div>
    </div>
  );
};

export default ConfirmCourseDeletion;
