import React from "react";
import styles from "./cart_items.module.scss";
import CartItem from "../../../../components/ui/cart-item/CartItem";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../redux/store";
import emptyCart from "../../../../assets/cart-images/empty-cart.png";

const CartItems = () => {
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  if (cartItems.length === 0) {
    return (
      <section className={styles.items}>
        <span className={styles.items_counter}>
          {cartItems.length > 0
            ? `${cartItems.length} courses in the cart`
            : `cart is empty`}
        </span>
        <div className={styles.items_empty}>
          <img src={emptyCart} alt="" className={styles.items_empty_image} />
        </div>
      </section>
    );
  }
  return (
    <section className={styles.items}>
      <span className={styles.items_counter}>
        {cartItems.length > 0
          ? `${cartItems.length} courses in the cart`
          : `cart is empty`}
      </span>
      <div className={styles.items_container}>
        {cartItems.map((item, indx) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default CartItems;
