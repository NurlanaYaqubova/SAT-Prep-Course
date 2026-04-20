import React from "react";
import "./ConfirmUploadModal.scss";

const ConfirmUploadModal: React.FC = () => {
  return (
    <div className="modal-upload">
      <h1>Confirm and Upload</h1>
      <p className="description">
        Are you sure you want to permanently delete this SAT Math question?
        <br />
        This action cannot be undone.
      </p>

      <div className="summary">
        <h2>Summary</h2>

        <div className="row">
          <div className="column">
            <div className="field">
              <div className="value">SAT Math Quiz 1</div>
              <label>Title</label>
            </div>

            <div className="field">
              <div className="value">Algebra, Geometry</div>
              <label>Topics</label>
            </div>
          </div>

          <div className="column">
            <div className="field">
              <div className="value">Advanced</div>
              <label>Level</label>
            </div>

            <div className="field">
              <div className="value">1</div>
              <label>Order</label>
            </div>
          </div>
        </div>
      </div>

      <div className="buttons">
        <button className="cancel-btn">Cancel</button>
        <button className="confirm-btn">Confirm and Upload</button>
      </div>
    </div>
  );
};

export default ConfirmUploadModal;
