import React from "react";
import styles from "./cart_cupon.module.scss";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../redux/store";
import { Link } from "react-router";

const CartCupon = () => {
  const coursesCart = useSelector(
    (state: RootState) => state.cartReducer.items
  );
  const totalPrice = coursesCart.reduce(
    (acc, curr) => acc + Number(curr.price),
    0
  );

  if (coursesCart.length > 0)
    return (
      <aside className={styles.cupon}>
        <div className={styles.cupon_container}>
          <div className={styles.cupon_container_totalprice}>
            <h3 className={styles.title}>Total:</h3>
            <p className={styles.price}>${totalPrice.toFixed(2)}AZN</p>
            <div className={styles.cupon_container_promo}>
              <input type="text" placeholder="Promocode" />
              <button className={styles.apply}>Apply Coupon</button>
            </div>
            <div className={styles.cupon_container_bottom}>
              <Link to="/payment?source=cart">
                <button className={styles.checkout}>Proceed to Checkout</button>
              </Link>
            </div>
          </div>
        </div>
      </aside>
    );
};

export default CartCupon;
