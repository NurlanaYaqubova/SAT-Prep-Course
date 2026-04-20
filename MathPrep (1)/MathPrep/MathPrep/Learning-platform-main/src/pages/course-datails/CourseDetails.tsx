import { useParams } from "react-router";
import CourseHero from "./sections/course-hero/CourseHero";
import WhatYouLearn from "./sections/what-you-learn/WhatYouLearn";
import Description from "./sections/description/Description";
import Requirements from "./sections/requirements/Requirements";
import CourseModules from "./sections/course-modules/CourseModules";
import Instructor from "./sections/instructor/Instructor";
import Feedback from "./sections/feedback/Feedback";
import Reviews from "./sections/reviews/Reviews";
import ServiceCard from "../../components/ui/service-card/ServiceCard";
import styles from "./course-details.module.scss";
import { mockCourses } from "../../mockCourseData";
import { useGetCoursesQuery } from "../../redux/api/coursesApi";
const mockServices = [
  {
    id: 1,
    title: "English for SAT",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "English for SAT",
  },
  {
    id: 2,
    title: "Math introduction",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "Math",
  },
  {
    id: 3,
    title: "Math for SAT",
    duration: "3 ay",
    days: "1,3,5",
    time: "1 saat",
    price: "100 AZN",
    label: "Math for SAT",
  },
];

const CourseDetails = () => {
  const { id } = useParams();

  const { data: allcourses, isLoading, isSuccess } = useGetCoursesQuery();
  const findedCourse = allcourses?.find((item) => item.id === id);

  const feedbackData = {
    averageRating: 5.0,
    totalReviews: 794,
    breakdown: [
      { stars: 5, count: 500 },
      { stars: 4, count: 124 },
      { stars: 3, count: 75 },
      { stars: 2, count: 57 },
      { stars: 1, count: 28 },
    ],
  };

  return (
    <div className={styles.details}>
      <CourseHero findedCourse={findedCourse} />
      <WhatYouLearn />
      <Description />
      <Requirements />
      <CourseModules />
      <Instructor findedCourse={findedCourse} />
      <Feedback {...feedbackData} />
      <Reviews />
      <div className={styles.details_services}>
        {mockServices.map((item, idx) => (
          <ServiceCard key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};

export default CourseDetails;
