import React from "react";
import styles from "./course-grid-card.module.scss";
import type { Course } from "../../../types/course";
import type { FC } from "react";
import StarRating from "../star-rating/StarRating";
import { Link } from "react-router";
interface CourseGridCardProps {
  course: Course;
}

const CourseGridCard: FC<CourseGridCardProps> = ({ course }) => {
  return (
    <div className={styles.card}>
      <div className={styles.card_image}>
        <img src={course.image} alt="card-Image" />
        <span className={styles.card_tag}>{course.tag}</span>
      </div>
      <div className={styles.card_content}>
        <h3 className={styles.card_content_title}>{course.title}</h3>
        <span className={styles.card_content_duration}>
          Müddət: <span>{course.duration}</span>
        </span>
        <span className={styles.card_content_rating}>
          <StarRating rating={course.rating} /> ({course.reviews})
        </span>
        <span className={styles.card_content_hour}>
          Dərs saatı: <span>{course.hour}</span>
        </span>
      </div>
      <div className={styles.card_bottom}>
        <div className={styles.card_bottom_price}>
          <span>Aylıq qiymət:</span>
          <p>{course.price}</p>
        </div>
        <Link to={`/courses/${course.id}`}><button className={styles.card_bottom_btn}>View</button></Link>
      </div>
    </div>
  );
};

export default CourseGridCard;
