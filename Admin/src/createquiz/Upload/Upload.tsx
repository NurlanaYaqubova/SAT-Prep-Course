import React from 'react';
import './Upload.scss';

const Upload: React.FC = () => {
  return (
    <div className="upload-wrapper">
      <div className="upload-dialog">
        <h2>Confirm and Upload</h2>
        <p>
          Are you sure you want to permanently delete this{' '}
          <strong>SAT Math Quiz 1</strong>?
        </p>

        <div className="quiz-name">
          <span><strong>SAT Math Quiz 1</strong></span>
        </div>

        <div className="upload-buttons">
          <button className="btn btn-cancel">Cancel</button>
          <button className="btn btn-confirm">Confirm and Upload</button>
        </div>
      </div>
    </div>
  );
};

export default Upload;
