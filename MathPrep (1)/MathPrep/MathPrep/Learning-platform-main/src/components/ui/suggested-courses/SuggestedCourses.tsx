import React from "react";
import "./suggested_courses.scss";
import groupStars from "../../../assets/quiz-images/Group 34980.png";
import cardImage from "../../../assets/my-courses-images/unsplash_QQ9LainS6tI (1).png";
const SuggestedCourses = () => {
  return (
    <div className="container">
      <div className="container__banner">
        <p className="container__tag">container Lessons course pack</p>
        <p className="container__description">
          You demonstrated strong skills in <strong>Algebra</strong> and{" "}
          <strong>Problem Solving</strong>. We suggest focusing on{" "}
          <strong>Geometry</strong>, particularly on{" "}
          <strong>Linear Equations</strong>, in your next lessons.
        </p>
        <button className="container__button">
          Go to your personalize course pack
        </button>

        <img src={groupStars} alt="" />
      </div>

      <div className="container__cards">
        {[...Array(5)].map((_, index) => (
          <div className="container__card" key={index}>
            <p className="container__card-category">Mathematics | Algebra</p>
            <h4 className="container__card-title">Linear Equations</h4>
            <div className="container__card-image">
              <img src={cardImage} alt="course" />
              <div className="container__card-play">&#9658;</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestedCourses;
