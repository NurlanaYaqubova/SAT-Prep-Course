import React from 'react';
import "./Deletion.scss";
import userIcon from './user.png';
import commentIcon from './comment.png';
import clockIcon from './clock.png';

const Deletion: React.FC = () => {
  return (
    <div className="container">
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
                <img src={userIcon} alt="User Icon" /> Period: 3 month
              </span>
              <span>
                <img src={commentIcon} alt="Comment Icon" /> 5 Module
              </span>
              <span>
                <img src={clockIcon} alt="Clock Icon" /> 1h 30m
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="actions">
        <button className="cancel-btn" type="button">Cancel</button>
        <button className="delete-btn" type="button">Confirm Delete</button>
      </div>
    </div>
  );
};

export default Deletion;
