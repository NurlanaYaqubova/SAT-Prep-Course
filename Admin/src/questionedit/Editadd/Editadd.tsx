import React from 'react';
import './Editadd.scss'; // SCSS dosyasını dahil et
import questionaddLogo from "./questionadd.png.gif";

const Editadd: React.FC = () => {
  return (
    <div className="container">
      <img
        src={questionaddLogo}
        alt="Success Illustration icon"
        className="illustration"
      />
      <h2>Your question successfully updated</h2>
      <div className="buttons">
        <button type="button" className="btn back" onClick={() => window.location.href = '/dashboard'}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Editadd;
