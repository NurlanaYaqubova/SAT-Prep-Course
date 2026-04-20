import React from "react";
import "./Access.scss";

const Access: React.FC = () => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Confirm student access</h2>
        <p className="confirm-text">
          Are you sure you want to grant Ali access to <br />
          the <strong>English for SAT</strong> course?
        </p>

        <div className="button-group">
          <button className="btn cancel-btn">Cancel</button>
          <button className="btn access-btn">Confirm and access</button>
        </div>
      </div>
    </div>
  );
};

export default Access;
