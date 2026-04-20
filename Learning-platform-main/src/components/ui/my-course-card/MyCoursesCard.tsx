import React from "react";
import styles from "./my-courses-card.module.scss";
import cardimg1 from "../../../assets/my-courses-images/unsplash_QQ9LainS6tI (1).png";
import type { Course } from "../../../types/course";
import { Link } from "react-router";
import CourseProgressBarSmall from "../CourseProgressBarSmall/CourseProgressBarSmall";

interface MyCoursesCardProps {
  course: Course;
}

const MyCoursesCard: React.FC<MyCoursesCardProps> = ({ course }) => {
  return (
    <Link to={`/my-course-detail/${course.id}`}>
      <div className={styles.card}>
        <div className={styles.card_image}>
          <img src={cardimg1} alt="" />
        </div>
        <span className={styles.card_tag}>{course.title}</span>
        <h3 className={styles.card_title}>{course.title}</h3>

        {/* <div className={styles.card_bar}>
          <div
            className={styles.card_bar_fill}
            style={{ width: `${60}%` }}
          ></div>
        </div>
        <div className={styles.card_progress}>
          <span>3/5 Module</span>
          <span>60%</span>
        </div> */}

        <CourseProgressBarSmall height={6} progress={56} width={"100%"} />
      </div>
    </Link>
  );
};

export default MyCoursesCard;
