import React from "react";
import styles from "./my_course_detail_header.module.scss";
import { IoArrowBackOutline } from "react-icons/io5";
import { useParams } from "react-router";
import { useGetPurchasedCoursesQuery } from "../../../../redux/api/coursesApi";
import CourseProgressBarSmall from "../../../../components/ui/CourseProgressBarSmall/CourseProgressBarSmall";
const MyCourseDetailHeader = () => {
  const param = useParams();
  const { data: myCourses, isLoading } = useGetPurchasedCoursesQuery();

  const detailedCourse = myCourses?.find((item) => item.id === param.id);

  return (
    <div className={styles.header}>
      <div className={styles.header_top}>
        <IoArrowBackOutline className={styles.icon} />
        <p className={styles.header_top_paths}>
          Animation is thekey of Succ...
        </p>

        <span>/ details</span>
      </div>
      <div className={styles.header_bottom}>
        <div className={styles.header_bottom_left}>
          <h2 className={styles.title}>{detailedCourse?.title}</h2>
        </div>
        <div className={styles.header_bottom_right}>
          <div className={styles.buttons}>
            <button className={styles.previous}>Previous Module</button>
            <button className={styles.next}>Next Module</button>
          </div>

          <CourseProgressBarSmall progress={56} height={8} width={"70%"} />
        </div>
      </div>
    </div>
  );
};

export default MyCourseDetailHeader;
