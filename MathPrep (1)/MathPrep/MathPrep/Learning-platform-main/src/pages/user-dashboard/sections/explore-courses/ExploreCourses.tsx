import React, { useState } from "react";
import styles from "./explore-courses.module.scss";
import { FiSearch } from "react-icons/fi";
import { IoFilterOutline } from "react-icons/io5";
import type { Course } from "../../../../types/course";
import { useGetCoursesQuery } from "../../../../redux/api/coursesApi";
import ExploreCoursesCard from "../../../../components/ui/explore-courses-card/ExploreCoursesCard";
import { AnimatePresence, motion } from "framer-motion";

interface MyCourseList {
  myCourses: Course[];
}
const ExploreCourses: React.FC<MyCourseList> = ({ myCourses }) => {
  const { data: CoursesStore, isLoading } = useGetCoursesQuery();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortByRating, setSortByRating] = useState<boolean>(false);

  const filteredCourses = CoursesStore?.filter((course) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      course.title.toLowerCase().includes(lowerSearch) ||
      course.instructor.toLowerCase().includes(lowerSearch)
    );
  });

  const handleSortByRating = () => {
    setSortByRating((prev) => !prev);
  };

  const sortedCourses = sortByRating
    ? filteredCourses?.sort((a, b) => b.rating - a.rating)
    : filteredCourses;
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
        <button onClick={handleSortByRating}>
          <IoFilterOutline />
          Sort by : {sortByRating ? "Rating" : "Latest"}
        </button>
      </div>

      <div className={styles["courses-list_grid"]}>
        <AnimatePresence mode="popLayout">
          {sortedCourses?.map((course) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ExploreCoursesCard
                key={course.id}
                course={course}
                myCourses={myCourses}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ExploreCourses;
