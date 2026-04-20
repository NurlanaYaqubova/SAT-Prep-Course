import React from "react";
import styles from "./my_course_detail_sidebar.module.scss";
import { IoArrowBackOutline } from "react-icons/io5";
import logoImage from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import CourseModuleAccordion from "../../ui/CourseModulAccordion";
const MyCourseDetailSidebar = () => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebar_head}>
        <h2 className={styles.sidebar_head_logo}>
          <img src={logoImage} alt="logo-image" />
          MathPrep
        </h2>
        <div className={styles.sidebar_head_backmenu}>
          <IoArrowBackOutline className={styles.icon} />
          <p>Back to menu</p>
        </div>
      </div>
      <div className={styles.sidebar_modules}>
        <div className={styles.sidebar_modules_header}>
          <h4 className={styles.title}>Course content</h4>
          <span className={styles["modules-done"]}>0/5 module done</span>
        </div>
        {[...Array(5)].map((module, index) => (
          <CourseModuleAccordion number={index} key={index} />
        ))}
      </div>
    </div>
  );
};

export default MyCourseDetailSidebar;
