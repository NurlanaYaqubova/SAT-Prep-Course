import React from "react";
import styles from "./trial-banner.module.scss";
import Button from "@mui/material/Button";
import { trialImages } from "../../../../assets/home-page-imgs/whyChooseImgs";

const TrialBanner = () => {
  return (
    <section className={styles.trial}>
      <div className={styles.trial_container}>
        <div className={styles.trial_container_content}>
          <div className={styles.trial_container_content_title}>
            <h2>Unlimited 7-day free trial</h2>
          </div>
          <ul className={styles.trial_container_content_list}>
            <li>
              <img src={trialImages[0]} alt="check-icon" /> Truly secular,
              inclusive, and diversity driven
            </li>
            <li>
              <img src={trialImages[0]} alt="check-icon" /> Easy to use, easy to
              teach
            </li>
            <li>
              <img src={trialImages[0]} alt="check-icon" /> All core subjects
              from one place, in uniform format
            </li>
            <li>
              <img src={trialImages[0]} alt="check-icon" /> Customizable to your
              unique learners’ needs
            </li>
            <li>
              <img src={trialImages[0]} alt="check-icon" /> Wide range of topics
              to choose from
            </li>
          </ul>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#F72585",
              borderRadius: "0.7rem",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "1.16rem",
              p: "0.7rem 1.5rem",
              fontFamily: "Montserrat",
              boxShadow: " 4.64px 4.64px 0px 0px rgba(130, 17, 84, 1)",
              "&:hover": {
                boxShadow: " 4.64px 4.64px 0px 0px rgba(140, 17, 84, 1)",
              },
            }}
          >
            Join for Free
          </Button>
        </div>
        <div className={styles.trial_container_image}>
          <img
            src={trialImages[4]}
            className={styles["yellow-lines"]}
            alt="pink-lines"
          />
          <img src={trialImages[1]} alt="fire icon" />
        </div>
        <img
          src={trialImages[2]}
          className={styles["trial-bgr"]}
          alt="bgr-img"
        />
      </div>
      <img
        src={trialImages[3]}
        className={styles["yellow-lines"]}
        alt="yellow-lines"
      />
    </section>
  );
};

export default TrialBanner;
