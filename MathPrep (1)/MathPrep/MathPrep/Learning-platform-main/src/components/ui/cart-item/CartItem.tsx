import React from "react";
import styles from "./cart_item.module.scss";
import cartItemImage from "../../../assets/cart-images/cartItemImage.png";
import { RiDeleteBin2Line } from "react-icons/ri";
import { FaCircle } from "react-icons/fa";
import { removeFromCart } from "../../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";
import type { Course } from "../../../types/course";
import coloredStar from "../../../assets/course-details-images/rating-star.png";
import emptyStar from "../../../assets/course-details-images/empty-Star-Icon.png";
type CartItemProps = {
  item: Course;
};

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const dispatch = useDispatch();
  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(item));
  };
  return (
    <div className={styles.item}>
      <div className={styles.item_container}>
        <div className={styles.item_container_left}>
          <div className={styles.image}>
            <img src={cartItemImage} alt={"cart item image"} />
          </div>
          <div className={styles.content}>
            <h3 className={styles.content_title}>{item.title}</h3>
            <p className={styles.content_author}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia,
              ratione!
            </p>
            <div className={styles.content_meta}>
              {/* {badge && <span className={styles.content_meta_badge}>Bestseller</span>} */}
              <span className={styles.content_meta_badge}>Bestseller </span>
              <span className={styles.content_meta_rating}>
                <strong>{item.rating}</strong>
                <span className={styles.stars}>
                  {[...Array(5)].map((_, indx) => {
                    return indx < item.rating ? (
                      <img src={coloredStar} alt="colloredstar" />
                    ) : (
                      <img src={emptyStar} alt="emptyStar" />
                    );
                  })}
                  <span className={styles.rating__counts}>
                    ({item.reviews})
                  </span>
                </span>
              </span>
            </div>
            <div className={styles.content_details}>
              <span>{item.hour}</span> <FaCircle className={styles.icon} />
              <span>34 lectures{item.lectures}</span> <FaCircle className={styles.icon} />
              <span>{item.level}</span>
            </div>
          </div>
        </div>
        <div className={styles.item_container_right}>
          <p className={styles.price}>{item.price}</p>
          <RiDeleteBin2Line
            className={styles.delete}
            onClick={handleRemoveFromCart}
          />
        </div>
      </div>
    </div>
  );
};

export default CartItem;
