import React from "react";
import styles from "./banner.module.scss";
import banner from "../../../../assets/all-courses-images/allcourses-banner.png";
import { Link } from "react-router";
const Banner = () => {
  return (
    <div className={styles.banner}>
      <div className={styles.banner_container}>
        <div className={styles.banner_container_left}>
          <div className={styles.path}>
           <Link to={'/'}><span className={styles.path_home}>Home</span></Link> 
            <span>&gt;</span>
            <span className={styles.path_courses}>All Sat Courses</span>
          </div>
          <h2 className={styles.title}>All Sat Courses</h2>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam,
            purus sit amet luctus venenatis, lectus magna fringilla urna,
            porttitor rhoncus
          </p>
        </div>
        <div className={styles.banner_container_right}>
          <img src={banner} alt="banner image" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
