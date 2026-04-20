import React from 'react';
import './Editdelete.scss';  // SCSS dosyasını import ettik

const Editdelete: React.FC = () => {
  return (
    <div className="dialog">
      <h2>Confirm Question Deletion</h2>
      <p>
        Are you sure you want to permanently delete this SAT Math question?
        <br />
        This action cannot be undone.
      </p>

      <h3>Question Details</h3>
      <div className="question-details">
        <div className="detail-box">
          <h4>Topic</h4>
          <p>Algebra</p>
        </div>
        <div className="detail-box">
          <h4>Question Snippet</h4>
          <p>Solve for x: 2x + 5 = 15</p>
        </div>
      </div>

      <div className="buttons">
        <button type="button" className="btn btn-cancel">Cancel</button>
        <button type="button" className="btn btn-delete">Confirm Delete</button>
      </div>
    </div>
  );
};

export default Editdelete;
