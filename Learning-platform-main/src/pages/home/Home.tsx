import React from "react";
import Hero from "./sections/hero/Hero";
import WhyChoose from "./sections/whychoose/WhyChoose";
import Mentors from "./sections/mentors/Mentors";
import TrialBanner from "./sections/trial-banner/TrialBanner";
import Results from "./sections/results/Results";
import OurService from "./sections/ourservice/OurService";
import LatestBlog from "./sections/latest-blog/LatestBlog";
import styles from "./home.module.scss";
import { useNavigation } from "../../context/NavigationContext";

const Home = () => {
  const { resultsRef, teachersRef, serviceRef } = useNavigation();

  return (
    <div className={styles.home}>
      <Hero />
      <WhyChoose />
      <div ref={resultsRef}>
        <Results />
      </div>
      <div ref={serviceRef}>
        <OurService />
      </div>
      <div ref={teachersRef}>
        <Mentors />
      </div>
      <TrialBanner />
      <LatestBlog />
    </div>
  );
};

export default Home;
