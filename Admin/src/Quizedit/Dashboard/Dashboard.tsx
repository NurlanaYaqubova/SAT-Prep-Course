import React from "react";
import "./Dashboard.scss";
import actionLogo from "./action.gif"; 
const Dashboard: React.FC = () => {
  return (
    <div className="container">
      <img src={actionLogo} alt="Owl" className="owl-image" />
      <h2>Quiz Successfully edited</h2>
      <p className="description">
        New Quiz within B.Tech spcl. in Health Informatics with <br />
        subject Network Engineering Added Successfully with the <br />
        following Tags : Mathematics, English, Hindi
      </p>
      <button className="btn">Back to Dashboard</button>
    </div>
  );
};

export default Dashboard;
