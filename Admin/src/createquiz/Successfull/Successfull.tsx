import React from 'react';
import './Successfull.scss';
import successOwl from './action.gif';

const Successfull: React.FC = () => {
  return (
    <div className="success-container">
      <img src={successOwl} alt="Success Owl" className="success-owl-image" />

      <h1 className="success-title">Quiz Created Successfully</h1>
      <p className="success-message">
        New Quiz within B.Tech spcl. in Health Informatics with <br />
        subject Network Engineering Added Successfully with the <br />
        following Tags: Mathematics, English, Hindi
      </p>

      <button className="success-dashboard-btn">Back to Dashboard</button>
    </div>
  );
};

export default Successfull;
