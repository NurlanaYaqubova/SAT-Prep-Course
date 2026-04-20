import React from "react";
import styles from "./bloq-card.module.scss";
import type { FC } from "react";

interface BloqCardProps {
  bi: string;
  pd: string;
  rt: string;
  t: string;
  sd: string;
}

const BlogCard: FC<BloqCardProps> = ({ bi, pd, rt, t, sd }) => {
  return (
    <>
      <div className={styles["blog-card"]}>
        <div className={styles["blog-card_image"]}>
          <img src={bi} alt="bloq-image" />
        </div>

        <div className={styles["blog-card_content"]}>
          <div className={styles["blog-card_content_meta"]}>
            <span>{pd}</span>
            <span>{rt}</span>
          </div>

          <h2 className={styles["blog-card_content_title"]}>{t}</h2>
          <p className={styles["blog-card_content_description"]}>{sd}</p>
        </div>
        <a href="#" className={styles["blog-card_link"]}>
          Read More
        </a>
      </div>
    </>
  );
};

export default BlogCard;
