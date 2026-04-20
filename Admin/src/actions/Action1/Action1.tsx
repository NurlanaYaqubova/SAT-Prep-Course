import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Action.scss";
import questionAddImg from "./questionadd.png";

const Action: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/action2"); // 3 saniyədən sonra Action2-yə keçid
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container">
      <img src={questionAddImg} alt="Success Illustration" className="illustration" />
      <h2>Please Wait While We <br /> Analyse Your Questions</h2>
      <p>Do not refresh or close this screen</p>
    </div>
  );
};

export default Action;
