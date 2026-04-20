import React from 'react';
import "./Upload.scss";
const Upload: React.FC = () => {
  return (
    <div className="modal">
      <h1>Confirm and Upload</h1>
      <p className="description">
        Are you sure you want to permanently <br /> upload this <b>English </b> SAT course?
        <br />
      </p>

      <div className="summary">
        <h2>Summary</h2>
        <div className="row">
          <div className="column">
            <div className="field">
              <label>Title</label>
              <div className="value">SAT Math Quiz 1</div>
            </div>
            <div className="field">
              <label>Topics</label>
              <div className="value">Algebra, Geometry</div>
            </div>
          </div>

          <div className="column">
            <div className="field">
              <label>Level</label>
              <div className="value">Advanced</div>
            </div>
            <div className="field">
              <label>Order</label>
              <div className="value">1</div>
            </div>
          </div>
        </div>
      </div>

      <div className="buttons">
        <button className="cancel-btn" type="button">Cancel</button>
        <button className="confirm-btn" type="button">Confirm and Upload</button>
      </div>
    </div>
  );
};

export default Upload;
