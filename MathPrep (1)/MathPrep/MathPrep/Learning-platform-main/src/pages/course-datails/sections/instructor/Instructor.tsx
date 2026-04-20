import React from "react";
import styles from "./instructor.module.scss";
import imageInstructor from "../../../../assets/course-details-images/ImageMentor.png";
import circleIcon from "../../../../assets/course-details-images/Circle-icon.png";
import coloredStar from "../../../../assets/course-details-images/rating-star.png";
import emptyStar from "../../../../assets/course-details-images/empty-Star-Icon.png";
import type { Course } from "../../../../types/course";

interface InstructorsProps {
  findedCourse: Course | undefined;
}

const Instructor: React.FC<InstructorsProps> = ({ findedCourse }) => {
  return (
    <section className={styles.instructor}>
      <div className={styles.instructor_container}>
        <div className={styles.instructor_container_head}>
          <h2 className={styles.title}>Instuctor</h2>
        </div>
        <div className={styles.instructor_container_content}>
          <div className={styles.instructor_container_content_image}>
            <img src={imageInstructor} alt="mentor-image" />
          </div>
          <div className={styles.instructor_container_content_info}>
            <h3 className={styles.name}>{findedCourse?.instructor}</h3>
            <p className={styles.role}>Senior developer expert instructor</p>
            <div className={styles.rating}>
              <span className={styles.rating_stars}>
                {[...Array(5)].map((_, indx) => (
                  <img
                    key={indx}
                    src={
                      findedCourse && indx < findedCourse?.rating
                        ? coloredStar
                        : emptyStar
                    }
                    alt="stars"
                  />
                ))}
              </span>
              <span className={styles.rating_score}>4,7/5</span>
              <span className={styles.rating_reviews}>(1023 Reviews)</span>
            </div>
            <p className={styles.description}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
              saepe et id quod necessitatibus alias expedita maxime est
              voluptatibus eius.
            </p>
            <div className={styles.stats}>
              <span>
                <img src={circleIcon} alt="circle icon" />
                12 Courses
              </span>
              <span>
                <img src={circleIcon} alt="circle icon" />
                2548 Students
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Instructor;
