import { IoIosStarOutline } from "react-icons/io";
import { IoIosStar } from "react-icons/io";
import styles from "./star-rating.module.scss";

interface StarRatingProps {
  rating: number;
}

const StarRating = ({ rating }: StarRatingProps) => {
  const roundRating = Math.round(rating);

  return (
    <div className={styles.stars}>
      {Array.from({ length: 5 }).map((_, index) =>
        index < roundRating ? (
          <IoIosStar className={styles.filled} key={index}/>
        ) : (
          <IoIosStarOutline className={styles.empty} key={index}/>
        )
      )}
    </div>
  );
};

export default StarRating;
