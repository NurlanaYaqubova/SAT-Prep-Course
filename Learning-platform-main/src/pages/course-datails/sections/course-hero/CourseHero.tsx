import React from "react";
import styles from "./course-hero.module.scss";
import { courseHeroImages } from "../../../../assets/course-details-images/courseDetails";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import type { Course } from "../../../../types/course";
import coloredStar from "../../../../assets/course-details-images/rating-star.png";
import emptyStar from "../../../../assets/course-details-images/empty-Star-Icon.png";
import { addToCart } from "../../../../redux/slices/cartSlice";
import type { RootState } from "../../../../redux/store";

interface FindedCourseProps {
  findedCourse: Course | undefined;
}

const CourseHero: React.FC<FindedCourseProps> = ({ findedCourse }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const courseItems = useSelector(
    (state: RootState) => state.cartReducer.items
  );

  const alreadyInCart = courseItems.some(
    (course) => course.id === findedCourse?.id
  );
  const handleAddToCart = () => {
    findedCourse && dispatch(addToCart(findedCourse));
    navigate("/cart");
  };
  console.log(findedCourse?.id);

  return (
    <section className={styles["course-hero"]}>
      <div className={styles["course-hero_container"]}>
        <div className={styles["course-hero_container_left"]}>
          <p className={styles.path}>
            <Link to={"/"}>
              <span className={styles.path_homelink}> Home </span>
            </Link>
            <span>&gt; </span>
            <Link to={"/courses"}>
              <span className={styles.path_linkcourses}>
                Programming Courses
              </span>
            </Link>
            <span>&gt;</span>
            <span className={styles.path_dark}>
              How to become an expert Web Developer
            </span>
          </p>
          <h2 className={styles.title}>{findedCourse?.title}</h2>
          <div className={styles.rating}>
            <span className={styles.rating_stars}>
              {[...Array(5)].map((_, indx) => (
                <img
                  key={indx}
                  src={
                    findedCourse && indx < findedCourse?.rating
                      ? coloredStar
                      : emptyStar
                  }
                  alt="stars"
                />
              ))}
            </span>
            <span className={styles.rating_score}>{findedCourse?.rating}</span>
            <span className={styles.rating_reviews}>
              ({findedCourse?.reviews})
            </span>
            <span className={styles.rating_students}>20337 Students</span>
          </div>
          <div className={styles.author}>
            <div className={styles.author_avatar}></div>
            <p className={styles.author_name}>{findedCourse?.instructor}</p>
          </div>
        </div>
        <div className={styles["course-hero_container_right"]}>
          <div className={styles.video}>
            <img src={courseHeroImages[0]} alt="gourse-image" />
          </div>
          <div className={styles.content}>
            <div className={styles.content_price}>
              <span className={styles.content_price_now}>
                ${findedCourse?.price}
              </span>
              <span className={styles.content_price_old}>$124.00</span>
            </div>
            <div className={styles.content_features}>
              <div className={styles.content_features_discount}>
                <p>
                  64 Document
                  <br /> courses
                </p>
                <button>50% OFF</button>
              </div>
              <ul className={styles.content_features_list}>
                <li>
                  <img src={courseHeroImages[1]} alt="Check-png" /> 24 Modules
                </li>
                <li>
                  <img src={courseHeroImages[1]} alt="Check-png" /> 12 Exercises
                </li>
                <li>
                  <img src={courseHeroImages[1]} alt="Check-png" /> Full Time
                  Access
                </li>
                <li>
                  <img src={courseHeroImages[1]} alt="Check-png" /> 20 Resources
                </li>
                <li>
                  <img src={courseHeroImages[1]} alt="Check-png" />
                  Certificate
                </li>
              </ul>
            </div>
            <div className={styles.content_buttons}>
              <button
                className={styles.content_buttons_add}
                onClick={handleAddToCart}
              >
                Add To Cart
              </button>

              <Link to={`/payment?ids=${findedCourse?.id}`}>
                <button className={styles.content_buttons_buy}>Buy Now</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseHero;
