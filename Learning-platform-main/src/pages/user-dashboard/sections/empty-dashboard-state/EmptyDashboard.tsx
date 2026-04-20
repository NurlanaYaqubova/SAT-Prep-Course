import React from "react";
import styles from "./empty-dashboard.module.scss";
import emptyMyCourses from "../../../../assets/my-courses-images/Tokyo Illustrations-11.png";
import { Link } from "react-router";
Link;
const EmptyDashboard = () => {
  return (
    <div className={styles["my-courses_container_main_content"]}>
      <p className={styles.text}>
        Start learning today. When you purchase a course, it will appear here.
      </p>
      <div className={styles.icon}>
        <img src={emptyMyCourses} alt="emtyIllustration" />
      </div>
      <div className={styles["button-box"]}>
        <Link to="/courses">
          <button>Browse Courses</button>
        </Link>
      </div>
    </div>
  );
};

export default EmptyDashboard;
