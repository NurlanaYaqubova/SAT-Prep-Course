import React from "react";
import styles from "./what-you-learn.module.scss";
import PinkCheckIcon from "../../../../assets/course-details-images/pink-check.png";
const WhatYouLearn = () => {
  return (
    <section className={styles["what-learn"]}>
      <div className={styles["what-learn_container"]}>
        <div className={styles["what-learn_container_head"]}>
          <h2 className={styles.title}>What you’ll learn from this course</h2>
        </div>
        <div className={styles["what-learn_container_content"]}>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
              Build fully websites and web apps for your startup or business.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
            Craft a portfolio of websites to apply for junior developer jobs.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
              Build fully websites and web apps for your startup or business.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
            Craft a portfolio of websites to apply for junior developer jobs.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
              Build fully websites and web apps for your startup or business.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
            Craft a portfolio of websites to apply for junior developer jobs.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
              Build fully websites and web apps for your startup or business.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
            Craft a portfolio of websites to apply for junior developer jobs.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
              Build fully websites and web apps for your startup or business.
            </p>
          </div>
          <div className={styles.item}>
            <img src={PinkCheckIcon} alt={"pink-check-icon"} />
            <p>
            Craft a portfolio of websites to apply for junior developer jobs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouLearn;
