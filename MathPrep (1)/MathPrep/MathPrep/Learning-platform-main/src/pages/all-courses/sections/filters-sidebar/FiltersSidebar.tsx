import styles from "./filters-sidebar.module.scss";
import { filtrationPngs } from "../../../../assets/all-courses-images/allCoursesImages";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../redux/store";
import type { Filters } from "../../../../types/course";
import {
  setFilters,
  clearFilters,
} from "../../../../redux/slices/coursesSlice";

type FilterProps = {
  visible: boolean;
};

const FiltersSidebar = ({ visible }: FilterProps) => {
  const dispatch = useDispatch();
  const filters = useSelector(
    (state: RootState) => state.coursesReducer.filters
  );

  const handleSetPrice = (priceType: "Pro" | "Free") => {
    dispatch(
      setFilters({
        ...filters,
        priceType: filters.priceType === priceType ? null : priceType,
      })
    );
  };
  const handleSetInstructor = (instructor: string | null) => {
    dispatch(
      setFilters({
        ...filters,
        instructor: filters.instructor === instructor ? null : instructor,
      })
    );
  };

  const handleSetCourse = (title: string) => {
    dispatch(
      setFilters({
        ...filters,
        title: filters.title === title ? null : title,
      })
    );
  };

  const handleSetLevel = (
    level: "Beginner" | "Intermediate" | "Advanced" | null
  ) => {
    dispatch(
      setFilters({
        ...filters,
        level: filters.level === level ? null : level,
      })
    );
  };

  const handleSetDuration = (duration: number) => {
    dispatch(
      setFilters({
        ...filters,
        duration: filters.duration === duration ? null : duration,
      })
    );
  };

  const isAnyFilterSelected = Object.values(filters).some(
    (value) => value !== null && value !== ""
  );

  return (
    <aside
      className={`${styles["filters-sidebar"]} ${
        !visible ? styles.hidden : ""
      } `}
    >
      <div className={styles["filters-sidebar_container"]}>
        <div className={styles["filters-sidebar_container_head"]}>
          <p className={styles.clear} onClick={() => dispatch(clearFilters())}>
            {isAnyFilterSelected && "Clear All"}
          </p>
        </div>
        <div className={styles["filters-sidebar_container_block"]}>
          <div className={styles["filters-sidebar_container_block_head"]}>
            <img src={filtrationPngs[0]} alt="carti_con" />
            <p className={styles.title}>Price</p>
          </div>

          <div className={styles.options}>
            {["Pro", "Free"].map((type, indx) => (
              <button
                key={type}
                onClick={() => handleSetPrice(type as "Pro" | "Free")}
                className={filters.priceType === type ? styles.active : ""}
              >
                <img src={filtrationPngs[indx + 1]} alt="" />
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Instructors */}
        <div className={styles["filters-sidebar_container_block"]}>
          <div className={styles["filters-sidebar_container_block_head"]}>
            <img src={filtrationPngs[3]} alt="instructors_icon" />
            <p className={styles.title}>Instructors</p>
          </div>
          <div className={styles.options}>
            <button
              onClick={() => handleSetInstructor("Nelson Djalo")}
              className={
                filters.instructor === "Nelson Djalo" ? styles.active : ""
              }
            >
              <div className={styles.image}>
                <img src={filtrationPngs[7]} alt="" />
              </div>
              Nelson Djalo
            </button>
            <button
              onClick={() => handleSetInstructor("Richard")}
              className={filters.instructor === "Richard" ? styles.active : ""}
            >
              <div className={styles.image}>
                <img src={filtrationPngs[8]} alt="" />
              </div>
              Richard
            </button>
            <button
              onClick={() => handleSetInstructor("Abz")}
              className={filters.instructor === "Abz" ? styles.active : ""}
            >
              <div className={styles.image}>
                <img src={filtrationPngs[9]} alt="" />
              </div>
              Abz
            </button>
          </div>
        </div>

        {/* Duration */}
        <div className={styles["filters-sidebar_container_block"]}>
          <div className={styles["filters-sidebar_container_block_head"]}>
            <img src={filtrationPngs[4]} alt="" />
            <p className={styles.title}>Duration</p>
          </div>
          <div className={styles.options}>
            {[1, 2, 3, 4, 5].map((month) => (
              <button
                key={month}
                onClick={() => handleSetDuration(month)}
                className={filters.duration === month ? styles.active : ""}
              >
                {month} ay
              </button>
            ))}
          </div>
        </div>

        {/* Courses */}
        <div className={styles["filters-sidebar_container_block"]}>
          <div className={styles["filters-sidebar_container_block_head"]}>
            <img src={filtrationPngs[5]} alt="" />
            <p className={styles.title}>Courses</p>
          </div>
          <div className={styles.options}>
            {["Math Introduction", "English for SAT", "Math for SAT"].map(
              (title) => (
                <button
                  key={title}
                  onClick={() => handleSetCourse(title)}
                  className={filters.title === title ? styles.active : ""}
                >
                  {title}
                </button>
              )
            )}
          </div>
        </div>

        {/* Level */}
        <div className={styles["filters-sidebar_container_block"]}>
          <div className={styles["filters-sidebar_container_block_head"]}>
            <img src={filtrationPngs[6]} alt="" />
            <p className={styles.title}>Level</p>
          </div>
          <div className={styles.options}>
            {["Beginner", "Intermediate", "Advanced"].map((level) => (
              <button
                key={level}
                onClick={() => handleSetLevel(level as Filters["level"])}
                className={filters.level === level ? styles.active : ""}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FiltersSidebar;
