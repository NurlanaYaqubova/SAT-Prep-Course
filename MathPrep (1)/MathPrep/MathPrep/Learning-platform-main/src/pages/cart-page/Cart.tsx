import React from "react";
import styles from "./cart.module.scss";
import CartItems from "./sections/CartItems/CartItems";
import CartCupon from "./sections/cart-cupon/CartCupon";
import CartRecomendations from "./sections/cart-recomendations/CartRecomendations";
import { Link } from "react-router";

const Cart = () => {
  return (
    <div className={styles.cart}>
      <div className={styles.cart_container}>
        <div className={styles.cart_container_path}>
          <Link to="/">
            <span>Home </span>
          </Link>
          <span>&gt;</span>
          <Link to="/courses">
            <span>All SAT Courses</span>
          </Link>
          <span>&gt;</span>
          <span>Course Details</span>
          <span>&gt;</span>
          <span className={styles["shopping-cart"]}>Shopping Cart</span>
        </div>
        <h2 className={styles.cart_container_title}>Shopping Cart</h2>
        <section className={styles.cart_container_main}>
          <CartItems />
          <CartCupon />
        </section>

        <CartRecomendations />
      </div>
    </div>
  );
};

export default Cart;
