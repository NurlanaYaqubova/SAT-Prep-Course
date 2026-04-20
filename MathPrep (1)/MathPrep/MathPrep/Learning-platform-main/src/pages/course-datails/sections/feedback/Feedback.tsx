import React from "react";
import styles from "./feedback.module.scss";
import RatingStar from "../../../../assets/course-details-images/rating-star.png";
import emptyStar from "../../../../assets/course-details-images/empty-Star-Icon.png";
import fiveStars from "../../../../assets/course-details-images/5-stars.png";
import { ratingStars } from "../../../../assets/course-details-images/courseDetails";
type FeedbackProps = {
  averageRating: number;
  totalReviews: number;
  breakdown: {
    stars: number;
    count: number;
  }[];
};

const Feedback: React.FC<FeedbackProps> = ({
  averageRating,
  totalReviews,
  breakdown,
}) => {
  const totalCount = breakdown.reduce((sum, b) => sum + b.count, 0);

  return (
    <section className={styles.feedback}>
      <div className={styles.feedback_container}>
        <div className={styles.feedback_container_head}>
          <h2 className={styles.title}>Feedback</h2>
        </div>
        <div className={styles.feedback_container_content}>
          <div className={styles.feedback_container_content_left}>
            <p className={styles.rating}>{averageRating.toFixed(1)}</p>
            <p className={styles.stars}>
              <img src={RatingStar} alt="rating-star icon" />
              <img src={RatingStar} alt="rating-star icon" />
              <img src={RatingStar} alt="rating-star icon" />
              <img src={RatingStar} alt="rating-star icon" />
              <img src={RatingStar} alt="rating-star icon" />
            </p>
            <p className={styles.label}>Course Rating</p>
          </div>
          <div className={styles.feedback_container_content_right}>
            {breakdown.map((item, i) => {
              const percent = (item.count / totalCount) * 100;

              return (
                <div key={item.stars} className={styles.bar}>
                  <div
                    //   style={{ width: `${percent + 20}%` }}
                    className={`${styles.bar_track} ${
                      styles[`track${item.stars}`]
                    }`}
                  >
                    <div
                      className={styles.bar_track_fill}
                      style={{ width: `${percent }%` }}
                    ></div>
                  </div>
                  <span className={styles.bar_label}>
                    {item.stars === 5 && <img src={ratingStars[4]} />}
                    {item.stars === 4 && <img src={ratingStars[3]} />}
                    {item.stars === 3 && <img src={ratingStars[2]} />}
                    {item.stars === 2 && <img src={ratingStars[1]} />}
                    {item.stars === 1 && <img src={ratingStars[0]} />}
                  </span>
                  <span className={styles.bar_count}>{item.count} Reviews</span>
                </div>

              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
