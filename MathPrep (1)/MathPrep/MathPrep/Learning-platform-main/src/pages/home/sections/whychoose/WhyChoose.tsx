import React from "react";
import styles from "./whychoose.module.scss";
import {
  whyChooseImages,
  whyDecorImgs,
} from "../../../../assets/home-page-imgs/whyChooseImgs";

const WhyChoose = () => {
  return (
    <section className={styles.why}>
      <img
        src={whyDecorImgs[0]}
        className={styles.why_imgstars}
        alt="decorStarsimg"
      />
     
      <div className={styles.why_container}>
        <div className={styles.why_container_head}>
          <h2>Why choose Us?</h2>
          <p>
            We are dedicated to providing the best SAT Math preparation
            experience. Our approach combines expert instruction, personalized
            learning, and proven strategies to ensure student success.
          </p>
        </div>
        <div className={styles.why_container_features}>
          <div className={styles.feature}>
            <div className={styles.feature_image}>
              <img src={whyChooseImages[1]} alt="Ai respomse icon" />
            </div>
            <div className={styles.feature_content}>
              <h4 className={styles.feature_content_title}>AI response</h4>
              <p className={styles.feature_content_text}>
                Personalized feedback <br/>for your answers <br/>powered by A
              </p>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.feature_image}>
              <img src={whyChooseImages[0]} alt="Experianced Instr-s icon" />
            </div>
            <div className={styles.feature_content}>
              <h4 className={styles.feature_content_title}>
                Experienced Instructors
              </h4>
              <p className={styles.feature_content_text}>
                Our team of instructors includes experienced math educators and
                SAT specialists with a track record of success.
              </p>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.feature_image}>
              <img src={whyChooseImages[2]} alt="Prooven results icon" />
            </div>
            <div className={styles.feature_content}>
              <h4 className={styles.feature_content_title}>Proven Results</h4>
              <p className={styles.feature_content_text}>
                Our students consistently achieve significant score
                improvements, with an average increase of 20%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
