import React, { useEffect } from "react";
import styles from "./all-courses.module.scss";
import Banner from "./sections/banner/Banner";
import FiltersSidebar from "./sections/filters-sidebar/FiltersSidebar";
import CoursesGrid from "./sections/courses-grid/CoursesGrid";
import { RiSearchLine } from "react-icons/ri";
import { IoFilter } from "react-icons/io5";
import { useState } from "react";
import SwitchOis from "../../components/ui/switch/SwitchOis";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../../redux/slices/coursesSlice";
import type { RootState } from "../../redux/store";
import { filterCourses } from "../../redux/selectors/courseSelectors";
import { useGetCoursesQuery } from "../../redux/api/coursesApi";
const AllCourses = () => {
  const [filtersVisible, setFiltersVisible] = useState<boolean>(true);
  const dispatch = useDispatch();
  const searchValue = useSelector(
    (state: RootState) => state.coursesReducer.filters.searchQuery
  );
  const [inputValue, setInputValue] = useState<string>(searchValue);

  const { data: fetchedCourses = [], isLoading } = useGetCoursesQuery();
  const filters = useSelector(
    (state: RootState) => state.coursesReducer.filters
  );
  const filteredCourses = filterCourses(fetchedCourses, filters);

  const handleToggleFilters = () => {
    setFiltersVisible((prev: boolean) => !prev);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(setSearchQuery(inputValue));
    }, 500);

    return () => clearTimeout(timeout);
  }, [inputValue, dispatch]);

  useEffect(() => {
    setInputValue(searchValue);
  }, [searchValue]);

  return (
    <div className={styles.allcourses}>
      <Banner />
      <div className={styles.allcourses_content}>
        <div className={styles.allcourses_content_controls}>
          <div className={styles.allcourses_content_controls_toggle}>
            <p>
              <IoFilter /> Filters
            </p>
            <SwitchOis
              handleToggleFilters={handleToggleFilters}
              visible={filtersVisible}
            />
          </div>
          <div className={styles.allcourses_content_controls_search}>
            <RiSearchLine className={styles["search-icon"]} />
            <input
              type="text"
              placeholder="Search Sat course..."
              value={inputValue}
              onChange={handleSearch}
            />
          </div>
        </div>
        <div className={styles.allcourses_content_body}>
          <FiltersSidebar visible={filtersVisible} />
          <CoursesGrid fullWidth={filtersVisible} courses={filteredCourses} />
        </div>
      </div>
    </div>
  );
};

export default AllCourses;
