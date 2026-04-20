import React from "react";
import styles from "./review-card.module.scss";
import coloredStar from "../../../assets/course-details-images/rating-star.png";
import emptyStar from "../../../assets/course-details-images/empty-Star-Icon.png";


interface ReviewCardProps {
  id: number;
  name: string;
  rating: number;
  date: string;
  content: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  id,
  name,
  rating,
  date,
  content,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.card_container}>
        <div className={styles.card_container_head}>
          <div className={styles.card_container_head_user}>
            <div className={styles.card_container_head_user_avatar}></div>
            <div className={styles.card_container_head_user_info}>
              <p className={styles.name}>{name}</p>
              <div className={styles.stars}>
                {[...Array(5)].map((_, indx) => (
                  <img
                    key={indx}
                    src={indx < rating ? coloredStar : emptyStar}
                    alt="rating stars"
                  />
                ))}
              </div>
              <p className={styles.date}>{date}</p>
            </div>
          </div>
        </div>
        <div className={styles.card_container_content}>
          <p className={styles.card_container_content_text}>{content}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
