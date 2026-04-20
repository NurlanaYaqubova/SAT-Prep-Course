import React from "react";
import styles from "./cart_recomendations.module.scss";
import { mockCourses } from "../../../../mockCourseData";
import CourseGridCard from "../../../../components/ui/course-grid-card/CourseGridCard";
import type { RootState } from "../../../../redux/store";
import { useSelector } from "react-redux";

const CartRecomendations = () => {
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const recomendedCourses = mockCourses.filter((item) => {
    return item.rating >= 4.5;
  });

  if (cartItems.length > 0)
    return (
      <section className={styles.recomendations}>
        <p className={styles.recomendations_text}>You might also like</p>
        <div className={styles.recomendations_container}>
          {recomendedCourses.map((item) => (
            <CourseGridCard course={item} key={item.id} />
          ))}
        </div>
      </section>
    );
};

export default CartRecomendations;
