import React from "react";
import styles from "./requirements.module.scss";
import PinkCheck from "../../../../assets/course-details-images/pink-check.png";

const Requirements = () => {
  return (
    <section className={styles.requirements}>
      <div className={styles.requirements_container}>
        <div className={styles.requirements_container_head}>
          <h2 className={styles.title}>Requirements</h2>
        </div>
        <ul className={styles.requirements_container_list}>
          <li className={styles.item}>
            <img src={PinkCheck} alt="pink-check-icon" /> No programming
            experience needed - I'll teach you everything you need to know
          </li>
          <li className={styles.item}>
            <img src={PinkCheck} alt="pink-check-icon" /> A Mac or PC computer
            with access to the internet
          </li>
          <li className={styles.item}>
            <img src={PinkCheck} alt="pink-check-icon" /> No previous coding
            experience is needed
          </li>
          <li className={styles.item}>
            <img src={PinkCheck} alt="pink-check-icon" /> All tools and software
            used in this course will be free
          </li>
          <li className={styles.item}>
            <img src={PinkCheck} alt="pink-check-icon" /> Any operating system:
            Mac, PC, Linux
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Requirements;
