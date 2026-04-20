import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Action2.scss";
import quizillustration from "./quiz-illustration.png";

const Action2: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/action3"); // 5 saniyədən sonra Action3-ə keçid
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container">
      <img src={quizillustration} alt="Success Illustration" className="illustration" />
      <h1>Empty</h1>
      <p>This can take a while, do not refresh or close <br /> this tab.</p>
    </div>
  );
};

export default Action2;