import React from 'react';
import './Deletion.scss';

const Deletion: React.FC = () => {
  return (
    <div className="deletion-overlay">
      <div className="deletion-modal">
        <h2 className="deletion-title">Confirm Student Deletion</h2>

        <p className="deletion-confirm-text">
          Are you sure you want to permanently delete{' '}
          <strong>Əli Məmmədov Tofiq</strong>? <br />
          <span className="deletion-warning">
            This action cannot be undone.
          </span>
        </p>

        <div className="deletion-student-details">
          <h4>
            <strong>Student Details</strong>
          </h4>
          <p>
            Əli Məmmədov Tofiq
            <span className="deletion-email">alimammadov@gmail.com</span>
          </p>
        </div>

        <div className="deletion-button-group">
          <button className="deletion-btn deletion-cancel-btn">
            Cancel
          </button>
          <button className="deletion-btn deletion-delete-btn">
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Deletion;
