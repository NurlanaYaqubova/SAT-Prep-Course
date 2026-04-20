import React from "react";
import styles from "./results.module.scss";
import ResultCard from "../../../../components/ui/result-card/ResultCard";
import ResSanjayImg from "../../../../assets/home-page-imgs/Result-Sanjay.png";
import BellaImg from "../../../../assets/home-page-imgs/Bela-41295911dd35cb94beb4cafb73dccba4.webp.png";
import CharaniImg from "../../../../assets/home-page-imgs/Charani-76cef2fbafd7e737d629b0834db4cc76.webp.png";
import SamuelImg from "../../../../assets/home-page-imgs/Samuel-9b4143d1ef5fd4a01e0d274a314f0d0a.webp.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import { useState } from "react";
import { resultsIcons } from "../../../../assets/home-page-imgs/whyChooseImgs";
const mock = {
  top_results: [
    {
      sn: "Alice Johnson",
      ws: "Math Tutoring",
      sdor: "Improved algebra score by 25% after 6 weeks of tutoring.",
      irp: ResSanjayImg,
    },
    {
      sn: "David Lee",
      ws: "SAT Prep",
      sdor: "Increased SAT score from 1150 to 1380 in 3 months.",
      irp: BellaImg,
    },
    {
      sn: "Maria González",
      ws: "Science Coaching",
      sdor: "Won 1st place in regional science fair with project on renewable energy.",
      irp: CharaniImg,
    },
    {
      sn: "Liam O'Connor",
      ws: "Essay Writing Help",
      sdor: "Accepted to 5 top-tier universities after refining personal statement.",
      irp: SamuelImg,
    },
    {
      sn: "Alice Johnson",
      ws: "Math Tutoring",
      sdor: "Improved algebra score by 25% after 6 weeks of tutoring.",
      irp: ResSanjayImg,
    },
    {
      sn: "David Lee",
      ws: "SAT Prep",
      sdor: "Increased SAT score from 1150 to 1380 in 3 months.",
      irp: BellaImg,
    },
    {
      sn: "Maria González",
      ws: "Science Coaching",
      sdor: "Won 1st place in regional science fair with project on renewable energy.",
      irp: CharaniImg,
    },
    {
      sn: "Liam O'Connor",
      ws: "Essay Writing Help",
      sdor: "Accepted to 5 top-tier universities after refining personal statement.",
      irp: SamuelImg,
    },
  ],
};

const Results = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className={styles.results}>
      <div className={styles.results_container}>
        <div className={styles.results_container_head}>
          <h2 className={styles.title}>Our Results</h2>
        </div>
        <Swiper
          modules={[Autoplay, Navigation]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          slidesPerView={3.8}
          spaceBetween={10}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
          }}
          grabCursor={true}
          className={styles["custom-swiper"]}
        >
          {mock.top_results.map((item, idx) => (
            <SwiperSlide key={idx} className={styles.slide}>
              <ResultCard {...item} isActive={idx === activeIndex} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <img
        src={resultsIcons[0]}
        className={styles.stars}
        alt="yello_stars_icon"
      />
      <img src={resultsIcons[1]} className={styles.cup} alt="gol-cup-icon" />
      <img
        src={resultsIcons[2]}
        className={styles.line}
        alt="green-line-icon"
      />
      <div className={styles.results_navigation}>
        <div className="swiper-button-prev">
          <img src={resultsIcons[4]} alt="" />
        </div>
        <div className="swiper-button-next">
          <img src={resultsIcons[3]} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Results;
