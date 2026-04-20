import React from "react";
import styles from "./explore_courses_card.module.scss";
import type { Course } from "../../../types/course";
import { IoIosStar } from "react-icons/io";
import CourseProgressBarSmall from "../CourseProgressBarSmall/CourseProgressBarSmall";
import { Link } from "react-router";
import { RiFileListLine } from "react-icons/ri";
import { MdOutlinePerson } from "react-icons/md";
import { MdOutlineWatchLater } from "react-icons/md";
import { exploreCardImages } from "../../../assets/explore-course-card-images/exploreCardImages";

type cardProps = {
  course: Course;
  myCourses: Course[];
};

const ExploreCoursesCard = ({ course, myCourses }: cardProps) => {
  const isAlreadyPurchased = myCourses.some((crs) => crs.id === course.id);
  return (
    <div className={styles.card}>
      <div className={styles.card_image}>
        {/* <img src="" alt="car" /> */}
        <span className={styles.nametag}>{course.title}</span>
        <span className={styles.leveltag}>
          {course.level}
          <img
            src={
              course.level === "Beginner"
                ? exploreCardImages[0]
                : course.level === "Intermediate"
                ? exploreCardImages[1]
                : exploreCardImages[2]
            }
            alt=""
          />
        </span>
      </div>
      <div className={styles.card_content}>
        <div className={styles.card_content_body}>
          <div className={styles.head}>
            <h3>{course.title}</h3>
            <span className={styles.rating}>
              <IoIosStar className={styles.rating_star} />
              {`${course.rating} (${course.reviews})`}
            </span>
          </div>
          <div className={styles.meta}>
            <span>
              <MdOutlinePerson className={styles.icon} />
              Period:3 months
            </span>
            <span>
              <RiFileListLine className={styles.icon} />5 modul
            </span>
            <span>
              <MdOutlineWatchLater className={styles.icon} /> 1h 30m
            </span>
          </div>
          <p className={styles.author}>{course.instructor}</p>
        </div>
        <div className={styles.card_content_bottom}>
          {isAlreadyPurchased ? (
            <>
              <CourseProgressBarSmall progress={60} height={6} width="50%" />
              <Link to={`/my-course-detail/${course.id}`}>
                <button>Resume</button>
              </Link>
            </>
          ) : (
            <>
              <p className={styles.price}>
                Aylıq qiymət <span>{course.price}AZN</span>
              </p>
              <Link to={`/courses/${course.id}`}>
                <button>View</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExploreCoursesCard;
