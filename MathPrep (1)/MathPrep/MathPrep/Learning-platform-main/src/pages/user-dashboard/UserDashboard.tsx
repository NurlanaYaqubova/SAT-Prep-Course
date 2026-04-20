import styles from "./user-dashboard.module.scss";
import SideMenu from "./layouts/side-menu/SideMenu";
import MyCoursesList from "./sections/my-courses-list/MyCoursesList";
import { useGetPurchasedCoursesQuery } from "../../redux/api/coursesApi";
import { useState } from "react";
import DashboardHeader from "./layouts/dashboard-header/DashboardHeader";
import ExploreCourses from "./sections/explore-courses/ExploreCourses";
import CoursesQuizResult from "./sections/courses-quiz-result/CoursesQuizResult";
import { useTestSubmit } from "../../context/TestSubmitContext";
import QuizesChoises from "./sections/quizes-choises/QuizesChoises";
import Tests from "./sections/tests/Tests";
import { useEffect } from "react";
const UserDashboard = () => {
  const { data: myCourses = [], isLoading } = useGetPurchasedCoursesQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByRating, setSortByRating] = useState(false);
  const [activeTab, setActiveTab] = useState<"explore" | "my-courses" | "quiz">(
    "my-courses"
  );

  const [isTestActive, setIsTestActive] = useState<boolean>(false);
  const { isSubmitted } = useTestSubmit();

  const filteredCourses = myCourses.filter((course) => {
    const lowerSearch = searchTerm.toLowerCase();

    return (
      course.title.toLowerCase().includes(lowerSearch) ||
      course.instructor.toLowerCase().includes(lowerSearch)
    );
  });


// quiz exit messages UserDashboard:
useEffect(() => {
  const msg = sessionStorage.getItem("quizExitMessage");
  if (msg) {
    alert(msg);
    sessionStorage.removeItem("quizExitMessage");
    sessionStorage.removeItem("quizExitReason");
  }
}, []);
  useEffect(() => {
    if (activeTab === "quiz") {
      setIsTestActive(false); // Сброс при первом заходе на вкладку Quiz
    }
  }, [activeTab]);
  const sortedCourses = sortByRating
    ? filteredCourses.sort((a, b) => b.rating - a.rating)
    : filteredCourses;
  return (
    <div className={styles["my-courses"]}>
      <SideMenu setActiveTab={setActiveTab} activeTab={activeTab} />
      <div className={styles["my-courses_container"]}>
        <DashboardHeader activeTab={activeTab} />
        <div className={styles["my-courses_container_main"]}>
          <div className={styles["my-courses_container_main"]}>
            {isLoading ? (
              <p>loading...</p>
            ) : activeTab === "quiz" && !isTestActive ? (
              <QuizesChoises setIsTestActive={setIsTestActive} />
            ) : activeTab === "quiz" && isTestActive ? (
              <Tests />
            ) : activeTab === "my-courses" && !isSubmitted ? (
              <MyCoursesList
                courses={sortedCourses}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                sortByRating={sortByRating}
                setSortByRating={setSortByRating}
              />
            ) : isSubmitted ? (
              <CoursesQuizResult />
            ) : (
              <ExploreCourses myCourses={myCourses} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
