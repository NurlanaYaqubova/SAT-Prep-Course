import React, { useState } from "react";
import styles from "./reviews.module.scss";
import ReviewCard from "../../../../components/ui/review_card/ReviewCard";
import RatingDropDown from "../../../../components/ui/dropDown/RatingDropDown";
import { motion, AnimatePresence } from "framer-motion";
const reviewDatas = [
  {
    id: 1,
    name: "Mas Ehan",
    rating: 4,
    date: "2 month ago",
    content: ` Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt,
    id eveniet quod voluptatum accusantium nobis totam, impedit
    praesentium nulla, sequi iure cum blanditiis nesciunt temporibus
    minima voluptatibus illum quibusdam nihil.`,
  },
  {
    id: 2,
    name: "Nur Aman",
    rating: 4,
    date: "2 month ago",
    content: ` Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt,
    id eveniet quod voluptatum accusantium nobis totam, impedit
    praesentium nulla, sequi iure cum blanditiis nesciunt temporibus
    minima voluptatibus illum quibusdam nihil.`,
  },
  {
    id: 3,
    name: "Mack Jovah",
    rating: 5,
    date: "2 month ago",
    content: ` Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt,
    id eveniet quod voluptatum accusantium nobis totam, impedit
    praesentium nulla, sequi iure cum blanditiis nesciunt temporibus
    minima voluptatibus illum quibusdam nihil.`,
  },
  {
    id: 4,
    name: "Sam Nicos",
    rating: 2,
    date: "2 month ago",
    content: ` Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt,
    id eveniet quod voluptatum accusantium nobis totam, impedit
    praesentium nulla, sequi iure cum blanditiis nesciunt temporibus
    minima voluptatibus illum quibusdam nihil.`,
  },

  {
    id: 5,
    name: "Emhr Kahim",
    rating: 3,
    date: "2 month ago",
    content: ` Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt,
    id eveniet quod voluptatum accusantium nobis totam, impedit
    praesentium nulla, sequi iure cum blanditiis nesciunt temporibus
    minima voluptatibus illum quibusdam nihil.`,
  },
];

const Reviews = () => {
  const [rating, setRating] = useState<number | "all">("all");

  const filteredReviews =
    rating === "all"
      ? reviewDatas
      : reviewDatas.filter((review) => review.rating === rating);
  return (
    <section className={styles.reviews}>
      <div className={styles.reviews_container}>
        <div className={styles.reviews_container_head}>
          <h2 className={styles.title}>Rewies</h2>
          <RatingDropDown value={rating} onChange={setRating} />
        </div>
        <div className={styles.container_content}>
        <AnimatePresence mode="popLayout">
          {filteredReviews.map((item, indx) => (
            <motion.div
              key={item.id}
              layout // ✅ ← это включает анимацию перестройки
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ReviewCard {...item} />
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
        <button className={styles.reviews_container_button}>
          More Reviews
        </button>
      </div>
    </section>
  );
};

export default Reviews;
