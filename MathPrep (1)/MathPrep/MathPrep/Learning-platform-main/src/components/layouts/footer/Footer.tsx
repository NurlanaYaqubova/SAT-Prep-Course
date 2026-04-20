import React from "react";

import styles from "./footer.module.scss";
import fbIcon from "../../../assets/home-page-imgs/fb-icon.png";
import instaIcon from "../../../assets/home-page-imgs/insta-icon.png";
import telegramIcon from "../../../assets/home-page-imgs/telegram-icon.png";
import wpIcon from "../../../assets/home-page-imgs/wp-icon.png";
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_container}>
        <div className={styles.footer_container_left}>
          <h3> MathPrep</h3>
          <nav>
            <a href="#">Our Results</a>
            <a href="#">Our Service</a>
            <a href="#">Our Teachers</a>
            <a href="#">About Us</a>
          </nav>
        </div>
        <div className={styles.footer_container_right}>
          <p> Our social media</p>
          <div className={styles.icons}>
            <img src={fbIcon} alt="fb-icon" />
            <img src={instaIcon} alt="insta-icon" />
            <img src={telegramIcon} alt="telegram-icon" />
            <img src={wpIcon} alt="wp-icon" />
          </div>
        </div>
      </div>
      <span className={styles.nocopy}>© Copyright 2025</span>
    </footer>
  );
};

export default Footer;
