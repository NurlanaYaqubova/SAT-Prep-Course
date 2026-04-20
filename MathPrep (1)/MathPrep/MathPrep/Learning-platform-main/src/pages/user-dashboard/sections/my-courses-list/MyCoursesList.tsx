import React from "react";
import styles from "./mycourses-list.module.scss";
import { FiSearch } from "react-icons/fi";
import { IoFilterOutline } from "react-icons/io5";
import MyCoursesCard from "../../../../components/ui/my-course-card/MyCoursesCard";
import type { Course } from "../../../../types/course";
import CourseProgressBar from "../../../../components/ui/CourseProgressBar/CourseProgressBar";
import { MdOutlineAssignment } from "react-icons/md";
import { AnimatePresence, motion } from "framer-motion";

interface MyCourseList {
  courses: Course[];
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  sortByRating: boolean;
  setSortByRating: (value: boolean) => void;
}
const MyCoursesList: React.FC<MyCourseList> = ({
  courses,
  searchTerm,
  setSearchTerm,
  sortByRating,
  setSortByRating,
}) => {
  return (
    <section className={styles["courses-list"]}>
      <div className={styles["courses-list_topbar"]}>
        <div className={styles.search}>
          <input
            type="text"
            placeholder="Search Course Name,Mentor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FiSearch />
        </div>
        <button onClick={() => setSortByRating(!sortByRating)}>
          <IoFilterOutline />
          {sortByRating ? "Sort by: Latest" : "Default Order"}
        </button>
      </div>
      <div className={styles["courses-list_continue"]}>
        <div className={styles["courses-list_continue_head"]}>
          <h2>Continue learning</h2>
        </div>
        <div className={styles["courses-list_continue_down"]}>
          <div className={styles["courses-list_continue_down_left"]}>
            <span>Project Network</span>
            <p>Investment Risk Management</p>
            <CourseProgressBar value={50} />
          </div>
          <div className={styles["courses-list_continue_down_right"]}>
            <div className={styles["resume-info"]}>
              <h3>Graded Quiz: Test your Project understanding</h3>
              <span>
                <MdOutlineAssignment />
                Graded Assignment (15 minutes)
              </span>
            </div>
            <button className={styles["resume-button"]}>Resume</button>
          </div>
        </div>
      </div>
      <div className={styles["courses-list_grid"]}>
        <AnimatePresence mode="popLayout">
          {courses.map((course) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <MyCoursesCard key={course.id} course={course} />{" "}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MyCoursesList;
