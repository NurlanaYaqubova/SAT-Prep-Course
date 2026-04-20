import React from "react";
import styles from "./my_course_detail_player.module.scss";
import { MdStar } from "react-icons/md";
import { BsPerson } from "react-icons/bs";
import { RiFileListLine } from "react-icons/ri";
import { FaRegClock } from "react-icons/fa";
import ExploreCourses from "../../../user-dashboard/sections/explore-courses/ExploreCourses";
import { exploreCardImages } from "../../../../assets/explore-course-card-images/exploreCardImages";
import { mentorsImages } from "../../../../assets/home-page-imgs/whyChooseImgs";
const MyCourseDetailPlayer = () => {
  return (
    <section className={styles.play}>
      <div className={styles.play_video}>
        <video controls src="..."></video>
      </div>
      <h2 className={styles.play_title}>
        Animation is the Key of Successful UI/UX Design
      </h2>
      <div className={styles.play_info}>
        <p className={styles.play_info_author}>
          <img src={mentorsImages[0]} alt="author image" />
          Emerson Siphron <span>| Ui UX Design. Apps Design</span>
        </p>
        <span className={styles.play_info_reviews}>
          <MdStar className={styles.icon} /> 4.5 (500 Reviews)
        </span>
      </div>
      <div className={styles.play_meta}>
        <div className={styles.play_meta_left}>
          <span>
            <BsPerson className={styles.icon} /> 500 student
          </span>
          <span>
            <RiFileListLine className={styles.icon} />5 Modul
          </span>
          <span>
            <FaRegClock className={styles.icon} />
            1h 30m
          </span>
        </div>
        <div className={styles.play_meta_right}>
          <span className={styles.level}>Intermediate</span>
          <img src={exploreCardImages[0]} alt="" />
        </div>
      </div>
    </section>
  );
};

export default MyCourseDetailPlayer;
