import styles from "./courses-grid.module.scss";
import type { Course } from "../../../../types/course";
import type { FC } from "react";
import CourseGridCard from "../../../../components/ui/course-grid-card/CourseGridCard";
import { motion, AnimatePresence } from "framer-motion";
interface CoursesGridProps {
  courses: Course[];
  fullWidth: boolean;
}

const CoursesGrid: FC<CoursesGridProps> = ({ fullWidth, courses }) => {
  let num = 45.4;

  return (
    <section
      className={`${styles.coursesgrid} ${
        !fullWidth ? styles["grid-full"] : ""
      }`}
    >
      <div className={styles.coursesgrid_container}>
        <AnimatePresence mode="popLayout">
          {courses.map((item) => (
            <motion.div
              key={item.id}
              layout 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <CourseGridCard course={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CoursesGrid;
