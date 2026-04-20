import styles from "./mastery.module.scss";

import React from "react";
const topics = [
  { name: "Nonlinear Functions", percent: 0 },
  { name: "Nonlinear Equations", percent: 0 },
  { name: "Equivalent Expressions", percent: 0 },
  { name: "Right Triangles and Trigonometry", percent: 0 },
  { name: "Data Analysis", percent: 0 },
  { name: "Linear Functions", percent: 0 },
];

const improvements = [
  "Equivalent Expressions",
  "Right Triangles and Trigonometry",
  "Equivalent Expressions",
  "Linear Functions",
];
const Mastery = () => {
  return (
    <div className={styles["container"]}>
      <h2 className={styles["container__title"]}>Mathematics Mastery Score</h2>
      <div className={styles["container__content"]}>
        <div className={styles["container__table"]}>
          <div className={styles["container__table-header"]}>
            <span>Topics</span>
            <span>container Level</span>
          </div>

          {topics.map((topic, index) => (
            <div key={index} className={styles["container__table-row"]}>
              <span>{topic.name}</span>
              <div className={styles["container__progress-bar"]}>
                <div
                  className={styles["container__progress-fill"]}
                  style={{ width: `${topic.percent}%` }}
                />
                <span className={styles["container__percent"]}>
                  {topic.percent}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles["container__improvements"]}>
          <h3 className={styles["container__improvements-title"]}>
            Top Three Areas for Improvement
          </h3>
          {improvements.map((item, index) => (
            <div key={index} className={styles["container__improvement-item"]}>
              <span className={styles["container__improvement-index"]}>
                {index + 1}.
              </span>
              <span className={styles["container__improvement-name"]}>
                {item}
              </span>
              <button className={styles["container__practice-btn"]}>
                Practice Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mastery;
