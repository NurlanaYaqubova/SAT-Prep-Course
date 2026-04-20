import React from "react";
import styles from "./hero.module.scss";
import { Button } from "@mui/material";
import mediaImg from "../../../../assets/home-page-imgs/images.png";
const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.hero_container}>
        <div className={styles.hero_container_text}>
          <h1> Find the Best Courses and Amazing Mentor</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut aliquam,
            purus sit amet luctus venenatis, lectus magna fringilla urna,
            porttitor rhoncus.
          </p>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#F72585",
              height: "3rem",
              borderRadius: "0.5rem",
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              textTransform: "none",
              marginTop: "1.5rem",
              boxShadow: "4.64px 4.64px 0px 0px #821154",
              "&:hover": {
                boxShadow: "4.64px 4.64px 0px 0px #821154",
              },
            }}
          >
            Join for Free
          </Button>
        </div>
        <div className={styles.hero_container_media}>
          <img src={mediaImg} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
