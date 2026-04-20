import React from "react";
import styles from "./courses_quiz_result.module.scss";
import QuizResultChart from "../../ui/charts/pie-chart/QuizResultChart";
import { IoIosArrowForward } from "react-icons/io";
import { BiLeftArrowCircle } from "react-icons/bi";
import ResultFeedback from "../result-feedback/ResultFeedback";
import generatedImage from "../../../../assets/quiz-images/Background.png";
import MathQuestionChart from "../../ui/charts/bar-chart/MathQuestionChart";
import Mastery from "../mastery/Mastery";
import SuggestedCourses from "../../../../components/ui/suggested-courses/SuggestedCourses";
import PieChartTopics from "../../ui/charts/pie-charts-topics/PieChartTopics";
import { Link } from "react-router";
import { useTestSubmit } from "../../../../context/TestSubmitContext";

const CoursesQuizResult = () => {
  const { setIsSubmitted } = useTestSubmit();

  return (
    <div className={styles["quiz-results"]}>
      <div className={styles["quiz-results_paths"]}>
        <div className={styles["path-up"]}>
          <Link to="/">
            <span>Home</span>
          </Link>
          <IoIosArrowForward className={styles["path-icon"]} />
          <Link to="/courses">
            <span>Courses</span>
          </Link>
          <IoIosArrowForward className={styles["path-icon"]} />
          <Link to="/my-course-detail/:id">
            <span>SAT</span>
          </Link>
          <IoIosArrowForward className={styles["path-icon"]} />
          <span>Quiz results</span>
        </div>
        <div
          className={styles["path-down"]}
          onClick={() => setIsSubmitted(false)}
        >
          <BiLeftArrowCircle className={styles["path-down_icon"]} /> Back to My
          Courses
        </div>
      </div>
      <section className={styles["quiz-results_test-analytics"]}>
        <div className={styles.head}>
          <h3>Your Test Analytics Report is Here!</h3>
          <img src={generatedImage} alt="" />
        </div>
        <p>
          Our AI-driven test offers precise score predictions and a thorough
          evaluation of your strengths and weaknesses, all derived from your
          answers to the questions.
        </p>
        <h2>Predicted SAT Score</h2>
        <QuizResultChart correct={4} total={9} />
      </section>
      <section>
        <ResultFeedback />
      </section>
      <section className={styles["quiz-results_pie-chart-topics"]}>
        <PieChartTopics />
      </section>
      <section className={styles["quiz-results_math-question-chart"]}>
        <h2>Math Question Analysis</h2>
        <MathQuestionChart />
      </section>

      <section className={styles["quiz-results_mastery"]}>
        <Mastery />
      </section>
      <section>
        <SuggestedCourses />
      </section>
    </div>
  );
};

export default CoursesQuizResult;
