import React from "react";
import styles from "./dashboard-header.module.scss";
import { useQuizLockdown } from "../../../../context/QuizLockDownContext";

type DashboardHeaderProps = {
  activeTab: "my-courses" | "explore" | "quiz";
};

const DashboardHeader = ({ activeTab }: DashboardHeaderProps) => {

  return (
    <section className={styles["my-courses_container_header"]}>
      <h2 className={styles.title}>
        {activeTab == "explore"
          ? "Explore Courses"
          : activeTab === "my-courses"
          ? "My Courses"
          : "Welcome, Saul. Good luck on test day"}
      </h2>
      <div className={styles.profile}>
        <div className={styles.profile_avatar}></div>
        <div className={styles.profile_settings}>
          <select name="" id=""></select>
        </div>
      </div>
    </section>
  );
};

export default DashboardHeader;
