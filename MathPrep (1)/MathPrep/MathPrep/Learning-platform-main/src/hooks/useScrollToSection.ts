import { useNavigation } from "./../context/NavigationContext";

export const useScrollToSection = () => {
  const { resultsRef, serviceRef, teachersRef } = useNavigation();

  const scrollTo = (section: "results" | "teachers" | "service") => {
    const refs = {
      results: resultsRef,
      teachers: teachersRef,
      service: serviceRef,
    };
    refs[section].current?.scrollIntoView({ behavior: "smooth" });
  };
  return { scrollTo };
};
