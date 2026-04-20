import type { Course, Filters } from "../../types/course";

export const filterCourses = (
  courses: Course[],
  filters: Filters
): Course[] => {
  return courses.filter((course) => {
    const matchesPrice =
      !filters.priceType || course.priceType === filters.priceType;

    const matchesLevel = !filters.level || course.level === filters.level;

    const matchesInstructor =
      !filters.instructor || course.instructor === filters.instructor;

    const matchesCourse = !filters.title || course.title === filters.title;

    const matchDuration =
      filters.duration === null ||
      (() => {
        const match = course.duration.match(/\d+/); // Извлекаем "2" из "2 ay"
        if (!match) return false;
        const durationNum = Number(match[0]);
        return durationNum === filters.duration;
      })();

    const matchesSearch =
      !filters.searchQuery ||
      course.title.toLowerCase().includes(filters.searchQuery.toLowerCase());

    return (
      matchesPrice &&
      matchesLevel &&
      matchesInstructor &&
      matchesCourse &&
      matchDuration &&
      matchesSearch
    );
  });
};
